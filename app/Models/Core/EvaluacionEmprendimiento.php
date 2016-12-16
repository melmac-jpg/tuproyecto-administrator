<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use DB, Lang, App, Log, Input;

class EvaluacionEmprendimiento extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.evaluacion_emprendimiento';

   	protected $primaryKey = 'codigo_evaluacion_emprendimiento';

   	public $timestamps = false;

   	public static function getEvaluation($evaluation) {
    	switch ($evaluation) :
		    case 'evaluationchallenge1': return 8;
		    case 'evaluationchallenge1_2': return 9;
			default: return 'Not evaluation identified';
		endswitch;
    }

	public static function getDataEvaluations() {

		$evaluations = [];
        $query = EvaluacionEmprendimiento::query();
        $query->select('evaluacion_emprendimiento.*', 'nombre_convocatoria');
        $query->join('core.fase', 'evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
		$query->where('evaluacion_emprendimiento.codigo_estado', '=', Estado::getState('active'));
		$query->where('evaluacion_emprendimiento.codigo_institucion', session('institution')->codigo_institucion);

        $query->orderby('codigo_evaluacion_emprendimiento','desc');

		// Get total posts
		$total_entries = $query->get()->count();

		// Get posts
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $evaluation) {
				$evaluations[] = EvaluacionEmprendimiento::buildEvaluation($evaluation);
			}
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $evaluations;
   		return $response;
	}

	/**
	 * Build Evaluation.
	*/
   	public static function buildEvaluation($evaluation)
   	{
		$object = new \stdClass();
		$object->codigo_evaluacion_emprendimiento = $evaluation->codigo_evaluacion_emprendimiento;
		$object->nombre_evaluacion_emprendimiento = $evaluation->nombre_evaluacion_emprendimiento;
		$object->descripcion_evaluacion_emprendimiento = $evaluation->descripcion_evaluacion_emprendimiento;
		$object->contador_evaluados = $evaluation->contador_evaluados;
		$object->contador_asignados = $evaluation->contador_asignados;
		$object->nombre_convocatoria = $evaluation->nombre_convocatoria;
		$object->pendientes = $evaluation->contador_asignados - $evaluation->contador_evaluados;

		return $object;
   	}
}
