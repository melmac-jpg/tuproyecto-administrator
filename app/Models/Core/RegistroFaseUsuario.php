<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Auth, Input, Validator;

use App\Models;

use TuProyecto;
use App\Models\Seguridad\Usuario;

class RegistroFaseUsuario extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.registro_fase_usuario';

    protected $primaryKey = 'codigo_registro_fase_usuario';

    public $timestamps = false;

    public function isValid($data)
    {
        $rules = [
            'entity' => 'required'
        ];

        $validator = Validator::make($data, $rules);
        if ($validator->passes()) {
            return true;
        }
        $this->errors = $validator->errors();
        return false;
    }

	public static function getParticipants(Convocatoria $program)
    {
        $participants = [];
        $query = RegistroFaseUsuario::query();

        $query->select("fase.codigo_evaluacion_emprendimiento","observaciones_registro_fase_usuario", "registro_fase_usuario.codigo_registro_fase_usuario", "registro_fase_usuario.codigo_usuario", "fecha_registro_fase_usuario", "hora_registro_fase_usuario", "registro_fase_usuario.codigo_fase", "entity.nombre_usuario as nombre_entidad", "registro_fase_usuario.visualizacion_usuario", "convocatoria.codigo_convocatoria", "codigo_orientacion_convocatoria","entity.nickname_usuario", "person.correo_electronico as correo_electronico",

            DB::raw('(CASE  WHEN observaciones_registro_fase_usuario IS NULL THEN false ELSE true END) as documentado'),

            DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),

            DB::raw(
                "(CASE fase.codigo_fase WHEN 134 THEN (
                    SELECT
                    SUM(
                        puntaje_opcion_encuesta +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN ( CASE
                            WHEN (
                                (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                FROM core.respuesta_encuesta as r1260
                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260) >= 300000
                            )
                            THEN 7.5 ELSE -7.5
                            END)
                        ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1256 and respuesta_encuesta.codigo_opcion_encuesta = 1668)
                            THEN ( CASE
                            WHEN (
                                (
                                SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0)) FROM core.respuesta_encuesta as resp
                                WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                ) < 300000
                            )
                            THEN -100 ELSE 0
                            END)
                            ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN (
                            CASE WHEN (
                                (
                                (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and ( resp.codigo_pregunta_encuesta = 1236 or
                                    (resp.codigo_pregunta_encuesta = 1393 and resp.codigo_opcion_encuesta = 1842
                                    and resp.cor_codigo_opcion_encuesta in (1856, 1857, 1858) )
                                )
                                ) < 300000
                                )
                                AND
                                (
                                (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                ) < 300000
                                )
                            ) THEN -100 ELSE 0 END)
                            ELSE 0 END
                        )
                    )
                    FROM core.respuesta_encuesta
                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                    WHERE respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario AND pregunta_encuesta.codigo_encuesta = convocatoria.codigo_encuesta
                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1256, 1395)
                    AND respuesta_encuesta.codigo_estado = 8
                )
                ELSE (
                    SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / t.divisor ), 2)
                    FROM (
                        SELECT codigo_grupo_item_eval,
                        SUM( COALESCE(valor_opc_eval_pregunta, 0) ) AS evaluacion,
                        (CASE codigo_grupo_item_eval
                            WHEN 1 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1249, 1246, 1247)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 2 THEN (
                                    SELECT SUM(
                                        (CASE pregunta_encuesta.codigo_pregunta_encuesta
                                            WHEN 1395
                                            THEN (
                                                (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                                                    THEN ( CASE
                                                        WHEN (
                                                            (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                                                FROM core.respuesta_encuesta as r1260
                                                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260
                                                            ) >= 300000
                                                        )
                                                    THEN 7.5 ELSE -7.5 END)
                                                ELSE 0 END)
                                            )
                                            ELSE puntaje_opcion_encuesta
                                        END)
                                    )
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1252, 1253, 1248, 1395)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 3 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1254, 1395, 1256)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 4 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1250, 1251)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                        ELSE 0 END) AS scoring,
                        (CASE codigo_grupo_item_eval
                            WHEN 1 THEN 2
                            WHEN 2 THEN 2
                        ELSE 1 END) AS divisor

                        FROM core.item_evaluacion_emprendimiento
                        LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                        LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
                        LEFT JOIN core.opc_eval_pregunta ON evaluacion_item_emprendimiento.valor_evaluacion_item = opc_eval_pregunta.codigo_opc_eval_pregunta

                        WHERE
                        item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9
                        AND (resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario OR seg_codigo_usuario IS NULL)

                        GROUP BY codigo_grupo_item_eval
                        ORDER BY codigo_grupo_item_eval
                    ) AS t
                )
            END) AS total_evaluation")
        );

        $query->join('core.fase', 'fase.codigo_fase', '=', 'registro_fase_usuario.codigo_fase');

        // User Program
        $query->join('seguridad.usuario as entity', 'registro_fase_usuario.codigo_usuario', '=', 'entity.codigo_usuario');
        $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
        $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
        $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        $query->join('core.convocatoria_institucion', function($join) {
            $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        if(Input::has('email')){
            $email = Input::get('email');
            $query->whereRaw("trim(lower(person.correo_electronico)) = trim(lower('$email'))");
        }

        if(Input::has('fecha_inicio')){
            $query->whereBetween('fecha_registro_fase_usuario',[Input::get('fecha_inicio'), Input::get('fecha_fin')]);
        }

        if(Input::has('visualizacion') ){
            $query->where('registro_fase_usuario.visualizacion_usuario', '=', Input::get('visualizacion'));
        }

        if(Input::has('phase')){
            $query->where('registro_fase_usuario.codigo_fase', '=', Input::get('phase'));
        }

        if(Input::has('sortby') && Input::has('scoring') )
        {
            $sortby = Input::get('sortby');
            $scoring = Input::get('scoring');
            $query->whereRaw("
                (CASE fase.codigo_fase WHEN 134 THEN (
                        SELECT
                        SUM(
                            puntaje_opcion_encuesta +
                            (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                                THEN ( CASE
                                WHEN (
                                    (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                    FROM core.respuesta_encuesta as r1260
                                    WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260) >= 300000
                                )
                                THEN 7.5 ELSE -7.5
                                END)
                            ELSE 0 END) +
                            (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1256 and respuesta_encuesta.codigo_opcion_encuesta = 1668)
                                THEN ( CASE
                                WHEN (
                                    (
                                    SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0)) FROM core.respuesta_encuesta as resp
                                    WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                    and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                    ) < 300000
                                )
                                THEN -100 ELSE 0
                                END)
                                ELSE 0 END) +
                            (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                                THEN (
                                CASE WHEN (
                                    (
                                    (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                    FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                    and ( resp.codigo_pregunta_encuesta = 1236 or
                                        (resp.codigo_pregunta_encuesta = 1393 and resp.codigo_opcion_encuesta = 1842
                                        and resp.cor_codigo_opcion_encuesta in (1856, 1857, 1858) )
                                    )
                                    ) < 300000
                                    )
                                    AND
                                    (
                                    (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                    FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                    and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                    ) < 300000
                                    )
                                ) THEN -100 ELSE 0 END)
                                ELSE 0 END
                            )
                        )
                        FROM core.respuesta_encuesta
                        INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                        LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                        WHERE respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario AND pregunta_encuesta.codigo_encuesta = convocatoria.codigo_encuesta
                        AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1256, 1395)
                        AND respuesta_encuesta.codigo_estado = 8
                    )
                    ELSE (
                        SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / t.divisor ), 2)
                        FROM (
                            SELECT codigo_grupo_item_eval,
                            SUM( COALESCE(valor_opc_eval_pregunta, 0) ) AS evaluacion,
                            (CASE codigo_grupo_item_eval
                                WHEN 1 THEN (
                                    SELECT SUM(puntaje_opcion_encuesta)
                                    FROM core.respuesta_encuesta
                                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                    WHERE pregunta_encuesta.codigo_encuesta = 49
                                    AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1249, 1246, 1247)
                                    AND respuesta_encuesta.codigo_estado = 8
                                )
                                WHEN 2 THEN (
                                    SELECT SUM(
                                        (CASE pregunta_encuesta.codigo_pregunta_encuesta
                                            WHEN 1395
                                            THEN (
                                                (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                                                    THEN ( CASE
                                                        WHEN (
                                                            (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                                                FROM core.respuesta_encuesta as r1260
                                                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260
                                                            ) >= 300000
                                                        )
                                                    THEN 7.5 ELSE -7.5 END)
                                                ELSE 0 END)
                                            )
                                            ELSE puntaje_opcion_encuesta
                                        END)
                                    )
                                    FROM core.respuesta_encuesta
                                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                    WHERE pregunta_encuesta.codigo_encuesta = 49
                                    AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1252, 1253, 1248, 1395)
                                    AND respuesta_encuesta.codigo_estado = 8
                                )
                                WHEN 3 THEN (
                                    SELECT SUM(puntaje_opcion_encuesta)
                                    FROM core.respuesta_encuesta
                                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                    WHERE pregunta_encuesta.codigo_encuesta = 49
                                    AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1254, 1395, 1256)
                                    AND respuesta_encuesta.codigo_estado = 8
                                )
                                WHEN 4 THEN (
                                    SELECT SUM(puntaje_opcion_encuesta)
                                    FROM core.respuesta_encuesta
                                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                    WHERE pregunta_encuesta.codigo_encuesta = 49
                                    AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1250, 1251)
                                    AND respuesta_encuesta.codigo_estado = 8
                                )
                            ELSE 0 END) AS scoring,
                            (CASE codigo_grupo_item_eval
                                WHEN 1 THEN 2
                                WHEN 2 THEN 2
                            ELSE 1 END) AS divisor

                            FROM core.item_evaluacion_emprendimiento
                            LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                            LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
                            LEFT JOIN core.opc_eval_pregunta ON evaluacion_item_emprendimiento.valor_evaluacion_item = opc_eval_pregunta.codigo_opc_eval_pregunta

                            WHERE
                            item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9
                            AND (resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario OR seg_codigo_usuario IS NULL)

                            GROUP BY codigo_grupo_item_eval
                            ORDER BY codigo_grupo_item_eval
                        ) AS t
                    )
                END) $sortby $scoring");
        }
        $query-> where('convocatoria.codigo_convocatoria', $program->codigo_convocatoria);
        $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
        $query-> where('convocatoria.codigo_estado', Estado::getState('active'));

        // Get total posts
        $total_entries = $query->count();

        // Get posts
        $query->orderBy('fecha_registro_fase_usuario','desc');
        $query->orderBy('hora_registro_fase_usuario','desc');

        $data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

        if(count($data) > 0) {
            foreach ($data as $participant) {
                $participants[] = RegistroFaseUsuario::buildParticipant($participant);
            }
        }

        $response = new \stdClass();
        $response->total_entries = $total_entries;
        $response->items = $participants;
        return $response;
    }

    public static function getRegisterPhase($registro)
    {
        $query = RegistroFaseUsuario::query();

        $query->select("fase.codigo_evaluacion_emprendimiento","observaciones_registro_fase_usuario","registro_fase_usuario.codigo_registro_fase_usuario", "registro_fase_usuario.codigo_usuario", "fecha_registro_fase_usuario", "hora_registro_fase_usuario", "registro_fase_usuario.codigo_fase", "entity.nombre_usuario as nombre_entidad", "registro_fase_usuario.visualizacion_usuario", "convocatoria.codigo_convocatoria", "codigo_orientacion_convocatoria","entity.nickname_usuario", "person.correo_electronico as correo_electronico",

            DB::raw('(CASE  WHEN observaciones_registro_fase_usuario IS NULL THEN false ELSE true END) as documentado'),

            DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),

            DB::raw(
                "(CASE fase.codigo_fase WHEN 134 THEN (
                    SELECT
                    SUM(
                        puntaje_opcion_encuesta +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN ( CASE
                            WHEN (
                                (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                FROM core.respuesta_encuesta as r1260
                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260) >= 300000
                            )
                            THEN 7.5 ELSE -7.5
                            END)
                        ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1256 and respuesta_encuesta.codigo_opcion_encuesta = 1668)
                            THEN ( CASE
                            WHEN (
                                (
                                SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0)) FROM core.respuesta_encuesta as resp
                                WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                ) < 300000
                            )
                            THEN -100 ELSE 0
                            END)
                            ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN (
                            CASE WHEN (
                                (
                                (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and ( resp.codigo_pregunta_encuesta = 1236 or
                                    (resp.codigo_pregunta_encuesta = 1393 and resp.codigo_opcion_encuesta = 1842
                                    and resp.cor_codigo_opcion_encuesta in (1856, 1857, 1858) )
                                )
                                ) < 300000
                                )
                                AND
                                (
                                (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                ) < 300000
                                )
                            ) THEN -100 ELSE 0 END)
                            ELSE 0 END
                        )
                    )
                    FROM core.respuesta_encuesta
                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                    WHERE respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario AND pregunta_encuesta.codigo_encuesta = convocatoria.codigo_encuesta
                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1256, 1395)
                    AND respuesta_encuesta.codigo_estado = 8
                )
                ELSE (
                    SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / t.divisor ), 2)
                    FROM (
                        SELECT codigo_grupo_item_eval,
                        SUM( COALESCE(valor_opc_eval_pregunta, 0) ) AS evaluacion,
                        (CASE codigo_grupo_item_eval
                            WHEN 1 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1249, 1246, 1247)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 2 THEN (
                                    SELECT SUM(
                                        (CASE pregunta_encuesta.codigo_pregunta_encuesta
                                            WHEN 1395
                                            THEN (
                                                (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                                                    THEN ( CASE
                                                        WHEN (
                                                            (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                                                FROM core.respuesta_encuesta as r1260
                                                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260
                                                            ) >= 300000
                                                        )
                                                    THEN 7.5 ELSE -7.5 END)
                                                ELSE 0 END)
                                            )
                                            ELSE puntaje_opcion_encuesta
                                        END)
                                    )
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1252, 1253, 1248, 1395)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 3 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1254, 1395, 1256)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 4 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1250, 1251)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                        ELSE 0 END) AS scoring,
                        (CASE codigo_grupo_item_eval
                            WHEN 1 THEN 2
                            WHEN 2 THEN 2
                        ELSE 1 END) AS divisor

                        FROM core.item_evaluacion_emprendimiento
                        LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                        LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
                        LEFT JOIN core.opc_eval_pregunta ON evaluacion_item_emprendimiento.valor_evaluacion_item = opc_eval_pregunta.codigo_opc_eval_pregunta

                        WHERE
                        item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9
                        AND (resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario OR seg_codigo_usuario IS NULL)

                        GROUP BY codigo_grupo_item_eval
                        ORDER BY codigo_grupo_item_eval
                    ) AS t
                )
            END) AS total_evaluation")
        );

        $query->join('core.fase', 'fase.codigo_fase', '=', 'registro_fase_usuario.codigo_fase');

        // User Program
        $query->join('seguridad.usuario as entity', 'registro_fase_usuario.codigo_usuario', '=', 'entity.codigo_usuario');
        $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
        $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
        $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        $query->join('core.convocatoria_institucion', function($join) {
            $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
        });
        
        $query-> where('registro_fase_usuario.codigo_registro_fase_usuario', $registro);
        $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
        $query-> where('convocatoria.codigo_estado', Estado::getState('active'));

        return  $query->first();
    }

    /**
    * Build ParticipantProgram.
    */
    public static function buildParticipant($partcipant)
    {
        $object = new \stdClass();
        $object->codigo_usuario = TuProyecto::encryptSrcParams([$partcipant->codigo_usuario]);
        $object->codigo_convocatoria = $partcipant->codigo_convocatoria;
        $object->codigo_registro_fase_usuario = TuProyecto::encryptSrcParams([$partcipant->codigo_registro_fase_usuario]);
        $object->total_evaluation = $partcipant->total_evaluation;
        $object->codigo_estado = $partcipant->codigo_estado;
        $object->nickname_usuario = $partcipant->nickname_usuario;
        $object->codigo_encuesta = $partcipant->codigo_encuesta;
        $object->nombre_usuario = $partcipant->nombre_usuario;
        $object->correo_electronico = $partcipant->correo_electronico;
        $object->nombre_entidad = $partcipant->nombre_entidad;
        $object->codigo_orientacion_convocatoria = $partcipant->codigo_orientacion_convocatoria;
        $object->visualizacion_usuario = $partcipant->visualizacion_usuario;
        $object->url_encuesta = $partcipant->url_encuesta;
        $object->fecha_registro = $partcipant->fecha_registro_fase_usuario;
        $object->hora_registro_fase_usuario = $partcipant->hora_registro_fase_usuario;
        $object->codigo_fase = $partcipant->codigo_fase;
        $object->observaciones_registro_fase_usuario = $partcipant->observaciones_registro_fase_usuario;
        $object->documentado = $partcipant->documentado;
        $object->codigo_evaluacion_emprendimiento = $partcipant->codigo_evaluacion_emprendimiento;

        $object->owner =  Auth::check() && Auth::user()->codigo_usuario == $partcipant->codigo_usuario ? true : false;

        return $object;
    }
}
