<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

use Tuproyecto;

use App\Models\Core\Estado, App\Models\Core\GrupoItemEval;

use App\Models\Seguridad\Usuario;

class ResultadoEvaluation extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.resultado_evaluacion_emprendimiento';

	protected $primaryKey = 'codigo_resultado_evaluacion';

	public $timestamps = false;


	public static function getResultEvaluations($evaluation, $registro)
    {

        $results = [];
        $query = AsignacionJurado::query();
        $query->select('asignacion_jurado.codigo_usuario','codigo_resultado_evaluacion', 'comentario_resultado_evaluacion',
 		DB::raw("(CASE usuario.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE usuario.nombre_usuario END) as nombre_usuario")
        	);

        $query->join('seguridad.usuario', 'asignacion_jurado.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');
        // Get Results Evaluation
		$query->leftjoin('core.resultado_evaluacion_emprendimiento', function($join) use($evaluation, $registro){
			$join->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
				->where('resultado_evaluacion_emprendimiento.codigo_estado', '=', Estado::getState('active'))
				->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', $evaluation)
				->where('resultado_evaluacion_emprendimiento.seg_codigo_usuario', '=', $registro->codigo_usuario);
        });
        $query-> where('asignacion_jurado.codigo_registro_fase_usuario', $registro->codigo_registro_fase_usuario );

        // Get posts
		$data = $query->get();

		//dd($data);
		if(count($data) > 0) {
			foreach ($data as $result) {

				$dataresult = new \stdClass();
				$dataresult->codigo_resultado_evaluacion = $result->codigo_resultado_evaluacion;
				$dataresult->comentario_resultado_evaluacion = $result->comentario_resultado_evaluacion;
				$dataresult->nombre_usuario = $result->nombre_usuario;

				$results[] = $dataresult;
			}
		}
		return $results;
    
    }

    /**
	 * Build Ressult Evaluation.
	*/
   	public static function buildResultEvaluation($result)
   	{
		$object = new \stdClass();

		$object->codigo_usuario = TuProyecto::encryptSrcParams([$result->codigo_usuario]);
        $object->codigo_registro_fase_usuario = TuProyecto::encryptSrcParams([$result->codigo_registro_fase_usuario]);
		$object->nombre_usuario =  $result->nombre_usuario;
		$object->codigo_convocatoria =  $result->codigo_convocatoria;
		$object->codigo_evaluacion_emprendimiento = $result->codigo_evaluacion_emprendimiento;
		$object->observaciones_registro_fase_usuario = $result->observaciones_registro_fase_usuario;
		$object->documentado = $result->documentado;

		// Get Items Evatualition
		$query = ItemEvaluacionEmprendimiento::query();
		$query->select('item_evaluacion_emprendimiento.codigo_grupo_item_eval','grupo_item_eval.nombre_grupo_item_eval', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', 'item_evaluacion_emprendimiento.codigo_tipo_evaluacion_item','item_evaluacion_emprendimiento.codigo_grup_opc_eval_pregunta', 'item_evaluacion_emprendimiento.nombre_item_evaluacion', 'nombre_grup_opc_eval_pregunta');
		$query->leftJoin('core.grup_opc_eval_pregunta', 'item_evaluacion_emprendimiento.codigo_grup_opc_eval_pregunta', '=', 'grup_opc_eval_pregunta.codigo_grup_opc_eval_pregunta');
		$query->leftJoin('core.grupo_item_eval', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval', '=', 'grupo_item_eval.codigo_grupo_item_eval');
		$query->where('item_evaluacion_emprendimiento.codigo_estado', '=', Estado::getState('active'));
		$query->where('codigo_evaluacion_emprendimiento', $result->codigo_evaluacion_emprendimiento);
		$query->orderBy('item_evaluacion_emprendimiento.orden_item_eval_emprendi','asc');
		$arItems = $query->get();

		// Groups Item Evaluation
		$query = GrupoItemEval::query();
		$query->select('texto_comentario_documentador','item_evaluacion_emprendimiento.codigo_grupo_item_eval','nombre_grupo_item_eval', 'promedio_conmutado');
		$query->join('core.item_evaluacion_emprendimiento', 'grupo_item_eval.codigo_grupo_item_eval', '=', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');

		$query->leftjoin('core.comen_documentador', function($join) use($result){
			$join->on('comen_documentador.codigo_grupo_item_eval', '=', 'grupo_item_eval.codigo_grupo_item_eval')
				->where('comen_documentador.codigo_estado', '=', Estado::getState('active'))
				->where('comen_documentador.codigo_registro_fase_usuario', '=', $result->codigo_registro_fase_usuario);
        });
		
		$query->where('codigo_evaluacion_emprendimiento', $result->codigo_evaluacion_emprendimiento);
		$query->where('item_evaluacion_emprendimiento.codigo_estado', Estado::getState('active'));
		$query->orderBy('grupo_item_eval.orden_grupo_item_eval','asc');
		$query->groupBy('grupo_item_eval.codigo_grupo_item_eval','item_evaluacion_emprendimiento.codigo_grupo_item_eval','nombre_grupo_item_eval','texto_comentario_documentador');
		$groups = $query->get();

		$groupsItem = [];
		foreach ($groups as $group) {
			$itemgroup = new \stdClass();
			$itemgroup->codigo_grupo_item_eval = $group->codigo_grupo_item_eval;
			$itemgroup->nombre_grupo_item_eval = $group->nombre_grupo_item_eval;
			$itemgroup->texto_comentario_documentador = $group->texto_comentario_documentador;
			$itemgroup->items = [];
			$groupoc = [];
			$itemsEval = $arItems->where('codigo_grupo_item_eval', $group->codigo_grupo_item_eval);
			if($itemsEval->count() > 0) {
				foreach ($itemsEval as $itemeval) {
					$item = new \stdClass();
					$item->codigo_item_evaluacion = $itemeval->codigo_item_evaluacion;
					$item->nombre_item_evaluacion = $itemeval->nombre_item_evaluacion;
					$item->codigo_tipo_evaluacion_item = $itemeval->codigo_tipo_evaluacion_item;
					$item->codigo_grup_opc_eval_pregunta = $itemeval->codigo_grup_opc_eval_pregunta;
					$item->nombre_grup_opc_eval_pregunta = $itemeval->nombre_grup_opc_eval_pregunta;
					// Add item
					$groupoc[] = $item;
				}
			}

			$itemgroup->experts = AsignacionJurado::where('codigo_registro_fase_usuario',  $result->codigo_registro_fase_usuario)->get();
			$itemgroup->items = $groupoc;
			// Add itemgroup
			$groupsItem[] = $itemgroup;
		}
		$object->grupos = $groupsItem;

		return $object;
   	}

}
