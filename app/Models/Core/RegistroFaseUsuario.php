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
        $query = Fase::query();

        $query->select("registro.codigo_registro_fase_usuario", "respuesta_encuesta.codigo_usuario","fecha_registro_fase_usuario", "hora_registro_fase_usuario","encuesta.codigo_encuesta", "encuesta.url_encuesta", "registro.codigo_fase","entity.nombre_usuario as nombre_entidad", "registro.codigo_estado",
            "registro.visualizacion_usuario","convocatoria.codigo_convocatoria", "codigo_orientacion_convocatoria","entity.nickname_usuario", "person.correo_electronico as correo_electronico",
                DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
                DB::raw('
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
                    ) AS total_evaluation
                ')
            );
        
        $query->join('core.registro_fase_usuario as registro', 'fase.codigo_fase', '=', 'registro.codigo_fase');
        $query->join('core.respuesta_encuesta', 'registro.codigo_usuario', '=', 'respuesta_encuesta.codigo_usuario');
        $query->join('core.pregunta_encuesta', 'respuesta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
        $query->leftjoin('core.opcion_encuesta','respuesta_encuesta.codigo_opcion_encuesta','=','opcion_encuesta.codigo_opcion_encuesta');

        // User Program
        $query->join('seguridad.usuario as entity', 'registro.codigo_usuario', '=', 'entity.codigo_usuario');

        if($program->codigo_orientacion_convocatoria == OrientacionConvocatoria::getOrientation('entity')){
            $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
            $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
        }else{
            $query->join('seguridad.usuario as person', 'registro.codigo_usuario', '=', 'person.codigo_usuario');
        }

        $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');

        $query->leftJoin('core.encuesta', 'convocatoria.codigo_encuesta', '=', 'encuesta.codigo_encuesta');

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
            $query->where('registro.visualizacion_usuario', '=', Input::get('visualizacion')); 
        }

        if(Input::has('phase')){
            $query->where('registro.codigo_fase', '=', Input::get('phase'));
        }

        if(Input::has('sortby') && Input::has('scoring') ){
        $sortby = Input::get('sortby');
        $scoring = Input::get('scoring');
        $query->havingRaw('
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
            )'.$sortby.' '.$scoring.' ');
        }
     
        $query->where('pregunta_encuesta.codigo_encuesta', $program->codigo_encuesta);
        $query->whereIn('pregunta_encuesta.codigo_pregunta_encuesta', [1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1256, 1395]);
        $query-> where('respuesta_encuesta.codigo_estado', Estado::getState('active'));
        $query-> where('convocatoria.codigo_convocatoria', $program->codigo_convocatoria);
        $query-> where('registro.codigo_estado', Estado::getState('active'));
        $query-> where('convocatoria.codigo_estado', Estado::getState('active'));

        $query->groupBy("respuesta_encuesta.codigo_usuario","fecha_registro_fase_usuario", "hora_registro_fase_usuario","encuesta.codigo_encuesta", "encuesta.url_encuesta","registro.codigo_fase","registro.visualizacion_usuario", "convocatoria.codigo_convocatoria", "codigo_orientacion_convocatoria","entity.nickname_usuario","person.correo_electronico", "entity.nombre_usuario", "person.nombre_usuario", "person.tipo_usuario", "persona.primer_apellido_persona", "persona.segundo_apellido_persona", "codigo_registro_fase_usuario");
        
        // Get total posts
        $total_entries = $query->get()->count();

        // Get posts
        $query->orderBy('registro.fecha_registro_fase_usuario','desc');
        $query->orderBy('registro.hora_registro_fase_usuario','desc');
        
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
        $object->codigo_fase = TuProyecto::encryptSrcParams([$partcipant->codigo_fase]);

        $object->owner =  Auth::check() && Auth::user()->codigo_usuario == $partcipant->codigo_usuario ? true : false;

        return $object;
    }
}
