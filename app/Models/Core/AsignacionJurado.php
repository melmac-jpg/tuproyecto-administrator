<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App;
use App\Models\Core\Estado;
use App\Models\Seguridad\Usuario;

class AsignacionJurado extends Model
{
    protected $table = 'core.asignacion_jurado';

    protected $primaryKey = 'codigo_asignacion_jurado';

    public $timestamps = false;

    public static function getEvaluated($evaluated) {
    	switch ($evaluated) :
		    case 'evaluated': return 1;
		    case 'notevaluated': return 2;
			default: return 'Not evaluated identified';
		endswitch;
    }

    public static function getAssignments(EvaluacionEmprendimiento $evaluation)
    {
   		$assignments = [];
		$query = AsignacionJurado::query();
		$query->select('asignacion_jurado.codigo_asignacion_jurado','asignacion_jurado.codigo_usuario as owner', 'fecha_asignacion_jurado', 'registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'asignacion_jurado.codigo_registro_fase_usuario', 'fase.url_fase', 'fase.nombre_fase', DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"), 'nombre_fase',
			// Project data
			DB::raw("usuario.nombre_usuario as nombre_usuario_proyecto"), DB::raw('(CASE  WHEN codigo_resultado_evaluacion IS NULL THEN false ELSE true END) as evaluation'), 'resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion', 'resultado_evaluacion_emprendimiento.hora_resultado_evaluacion','person.correo_electronico',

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

		// User project
		$query->join('core.registro_fase_usuario', 'asignacion_jurado.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');

		$query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
		$query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->leftJoin('core.persona', 'asignacion_jurado.codigo_usuario', '=', 'persona.codigo_usuario');
		$query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
		
		$query->join('core.entidad', 'registro_fase_usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
		$query->join('seguridad.usuario as person', 'asignacion_jurado.codigo_usuario', '=', 'person.codigo_usuario');

		// User institution
		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
        });


        // Get Results Evaluation
		$query->leftjoin('core.resultado_evaluacion_emprendimiento', function($join) use($evaluation){
			$join->on('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento')
			    ->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
				->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=',  $evaluation->codigo_evaluacion_emprendimiento);
        });
        
        if(Input::has('evaluated')){
        	if(Input::get('evaluated') == AsignacionJurado::getEvaluated('evaluated')){
           		$query->whereNotNull('codigo_resultado_evaluacion');
            }
            if(Input::get('evaluated') == AsignacionJurado::getEvaluated('notevaluated')){
           		$query->whereNull('codigo_resultado_evaluacion');
            }
        }

        if(Input::has('email')){
            $email = Input::get('email');
            $query->whereRaw("trim(lower(person.correo_electronico)) = trim(lower('$email'))");
        }

       	if(Input::has('emprendimiento')) {
			$query->whereRaw("usuario.nombre_usuario ilike '%".Input::get('emprendimiento')."%'");
 		}

		$query->where('fase.codigo_evaluacion_emprendimiento', $evaluation->codigo_evaluacion_emprendimiento);
		$query->whereIn('asignacion_jurado.codigo_estado', [Estado::getState('active'), Estado::getState('evaluated')]);

		// Get total posts
		$total_entries = $query->count();

		// Get posts
   		$query->orderBy('registro_fase_usuario.codigo_usuario','desc');
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $evaluation) {
				$assignments[] = AsignacionJurado::buildAssignment($evaluation);
			}
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $assignments;
   		return $response;
    }

    public static function getRegistersList()
    {
        $assignments = [];
        $query = RegistroFaseUsuario::query();
        $query->select('registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'convocatoria.nombre_convocatoria', 'fase.nombre_fase', 'usuario.nombre_usuario', 'registro_fase_usuario.codigo_registro_fase_usuario'
        );

        $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
        $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');

        // User institution
        $query->join('core.usuario_institucion', function($join) {
            $join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                ->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        $query->join('core.convocatoria_institucion', function($join) {
            $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        $query->whereNotNull('fase.codigo_evaluacion_emprendimiento');


        if(Input::has('program')) {
            $query->where('convocatoria.codigo_convocatoria', '=', Input::get('program'));
        }

        if(Input::has('phase')) {
            $query->where('registro_fase_usuario.codigo_fase', '=', Input::get('phase'));
        }

        if(Input::has('emprendimiento')) {
            $query->whereRaw("usuario.nombre_usuario ilike '%".Input::get('emprendimiento')."%'");
        }

        // Get total posts
        $total_entries = $query->count();


        // Get posts
        $query->orderBy('registro_fase_usuario.codigo_usuario','desc');
        $data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

        if(count($data) > 0) {
            foreach ($data as $assignment) {

                $entrepreneurship = new \stdClass();
                $entrepreneurship->codigo_fase = $assignment->codigo_fase;
                $entrepreneurship->codigo_registro_fase_usuario = $assignment->codigo_registro_fase_usuario;
                $entrepreneurship->codigo_evaluacion_emprendimiento = $assignment->codigo_evaluacion_emprendimiento;
                $entrepreneurship->nombre_convocatoria = $assignment->nombre_convocatoria;
                $entrepreneurship->nombre_fase = $assignment->nombre_fase;
                $entrepreneurship->nombre_usuario = $assignment->nombre_usuario;

                $assignments[] = $entrepreneurship;
            }
        }

        $response = new \stdClass();
        $response->total_entries = $total_entries;
        $response->items = $assignments;
        return $response;
    }

    public static function getAssignmentJury($register)
    {
        $assignments = [];
        $query = AsignacionJurado::query();
        $query->select('asignacion_jurado.codigo_asignacion_jurado','asignacion_jurado.codigo_usuario', 'fecha_asignacion_jurado', 'registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'asignacion_jurado.codigo_registro_fase_usuario', 'fase.url_fase', 'fase.nombre_fase', DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
            // Project data
            DB::raw("usuario.nombre_usuario as nombre_usuario_proyecto"),'person.correo_electronico', 'registro_fase_usuario.visualizacion_usuario','fecha_evaluacion_jurado','lugar_evaluacion_jurado'
        );

        // User project
        $query->join('core.registro_fase_usuario', 'asignacion_jurado.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');

        $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
        $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->leftJoin('core.persona', 'asignacion_jurado.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        
        $query->join('core.entidad', 'registro_fase_usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
        $query->join('seguridad.usuario as person', 'asignacion_jurado.codigo_usuario', '=', 'person.codigo_usuario');

        // User institution
        $query->join('core.usuario_institucion', function($join) {
            $join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                ->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
        });


        // Get Results Evaluation
        // $query->leftjoin('core.resultado_evaluacion_emprendimiento', function($join) use($evaluation){
        //     $join->on('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento')
        //         ->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
        //         ->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=',  $evaluation->codigo_evaluacion_emprendimiento);
        // });
        

        $query->where('asignacion_jurado.codigo_registro_fase_usuario', $register);
        $query->whereIn('asignacion_jurado.codigo_estado', [Estado::getState('active'), Estado::getState('evaluated')]);

        // Get total posts
        $total_entries = $query->count();

        // Get posts
        $query->orderBy('asignacion_jurado.codigo_asignacion_jurado','desc');
        $data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

        if(count($data) > 0) {
            foreach ($data as $evaluation) {
                $assignments[] = AsignacionJurado::buildAssignment($evaluation);
            }
        }

        return $assignments;
    
    }

    public static function getDataJury($register)
    {
        $query = AsignacionJurado::query();
        $query->select('asignacion_jurado.codigo_asignacion_jurado','asignacion_jurado.codigo_usuario as owner', 'fecha_asignacion_jurado', 'registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'asignacion_jurado.codigo_registro_fase_usuario', 'fase.url_fase', 'fase.nombre_fase', DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
            // Project data
            DB::raw("usuario.nombre_usuario as nombre_usuario_proyecto"),'person.correo_electronico', 'registro_fase_usuario.visualizacion_usuario','fecha_evaluacion_jurado','lugar_evaluacion_jurado'
        );

        // User project
        $query->join('core.registro_fase_usuario', 'asignacion_jurado.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');

        $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
        $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->leftJoin('core.persona', 'asignacion_jurado.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        
        $query->join('core.entidad', 'registro_fase_usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
        $query->join('seguridad.usuario as person', 'asignacion_jurado.codigo_usuario', '=', 'person.codigo_usuario');

        // User institution
        $query->join('core.usuario_institucion', function($join) {
            $join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                ->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        // Get Results Evaluation
        // $query->leftjoin('core.resultado_evaluacion_emprendimiento', function($join) use($evaluation){
        //     $join->on('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento')
        //         ->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
        //         ->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=',  $evaluation->codigo_evaluacion_emprendimiento);
        // });

        $query->where('asignacion_jurado.codigo_registro_fase_usuario', $register->codigo_registro_fase_usuario);
        $query->where('asignacion_jurado.codigo_usuario', $register->codigo_usuario);
        $query->whereIn('asignacion_jurado.codigo_estado', [Estado::getState('active'), Estado::getState('evaluated')]);
        return  $query->first();
    }

    /**
    * Build Assignment.
    */
    public static function buildAssignment($assignment)
    {
        $object = new \stdClass();
        $object->codigo_registro_fase_usuario = $assignment->codigo_registro_fase_usuario;
        $object->codigo_usuario = $assignment->codigo_usuario;
		$object->codigo_fase = $assignment->codigo_fase;
		$object->codigo_asignacion_jurado = $assignment->codigo_asignacion_jurado;
		$object->codigo_evaluacion_emprendimiento = $assignment->codigo_evaluacion_emprendimiento;
		$object->nombre_usuario_proyecto = $assignment->nombre_usuario_proyecto;
		$object->nombre_usuario = $assignment->nombre_usuario;
        $object->fecha_asignacion_jurado = $assignment->fecha_asignacion_jurado;
        $object->fecha_evaluacion_jurado = $assignment->fecha_evaluacion_jurado;
		$object->lugar_evaluacion_jurado = $assignment->lugar_evaluacion_jurado;
		$object->evaluation = $assignment->evaluation;
		$object->fecha_resultado_evaluacion = $assignment->fecha_resultado_evaluacion;
		$object->hora_resultado_evaluacion = $assignment->hora_resultado_evaluacion;
		$object->correo_electronico = $assignment->correo_electronico;
        $object->total_evaluation = $assignment->total_evaluation;
        $object->nombre_convocatoria = $assignment->nombre_convocatoria;
        $object->nombre_fase = $assignment->nombre_fase;
		$object->visualizacion_usuario = $assignment->visualizacion_usuario;

        return $object;
    }
}
