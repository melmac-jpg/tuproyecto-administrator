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
		$query->select('asignacion_jurado.codigo_asignacion_jurado','asignacion_jurado.codigo_usuario as owner', 'fecha_asignacion_jurado', 'registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'asignacion_jurado.codigo_registro_fase_usuario', 'fase.url_fase', 'fase.nombre_fase', DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
			// Project data
			DB::raw("usuario.nombre_usuario as nombre_usuario_proyecto"), DB::raw('(CASE  WHEN codigo_resultado_evaluacion IS NULL THEN false ELSE true END) as evaluation'), 'resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion', 'resultado_evaluacion_emprendimiento.hora_resultado_evaluacion','person.correo_electronico'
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

    public static function getAssignmentsList()
    {
   		$assignments = [];
		$query = RegistroFaseUsuario::query();
		$query->select('registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'convocatoria.nombre_convocatoria', 'fase.nombre_fase', 'usuario.nombre_usuario'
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

		// Get total posts
		$total_entries = $query->count();


		// Get posts
   		$query->orderBy('registro_fase_usuario.codigo_usuario','desc');
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $evaluation) {

				$entrepreneurship = new \stdClass();
				$entrepreneurship->codigo_fase = $evaluation->codigo_fase;
				$entrepreneurship->codigo_evaluacion_emprendimiento = $evaluation->codigo_evaluacion_emprendimiento;
				$entrepreneurship->nombre_convocatoria = $evaluation->nombre_convocatoria;
				$entrepreneurship->nombre_fase = $evaluation->nombre_fase;
				$entrepreneurship->nombre_usuario = $evaluation->nombre_usuario;

				$assignments[] = $entrepreneurship;
			}
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $assignments;
   		return $response;
    }

    /**
    * Build Assignment.
    */
    public static function buildAssignment($assignment)
    {
        $object = new \stdClass();
		$object->codigo_fase = $assignment->codigo_fase;
		$object->codigo_asignacion_jurado = $assignment->codigo_asignacion_jurado;
		$object->codigo_evaluacion_emprendimiento = $assignment->codigo_evaluacion_emprendimiento;
		$object->nombre_usuario_proyecto = $assignment->nombre_usuario_proyecto;
		$object->nombre_usuario = $assignment->nombre_usuario;
		$object->fecha_asignacion_jurado = $assignment->fecha_asignacion_jurado;
		$object->evaluation = $assignment->evaluation;
		$object->fecha_resultado_evaluacion = $assignment->fecha_resultado_evaluacion;
		$object->hora_resultado_evaluacion = $assignment->hora_resultado_evaluacion;
		$object->correo_electronico = $assignment->correo_electronico;

        return $object;
    }
}
