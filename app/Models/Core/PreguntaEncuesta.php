<?php

namespace App\Models\Core;

use Input;
use App\Models\Core\Estado;

use Illuminate\Http\Request;

use Illuminate\Database\Eloquent\Model;

class PreguntaEncuesta extends Model
{
    protected $table = 'core.pregunta_encuesta';

    protected $primaryKey = 'codigo_pregunta_encuesta';

    public $timestamps = false;

    public static function getType($type) {
        switch ($type) :
            case 'open': return 1;
            case 'single': return 2;
            case 'multiple': return 3;
            case 'upload': return 4;
            case 'matriz': return 5;
            default: return 'Not type identified';
        endswitch;
    }

    public static function getTypeField($type) {
        switch ($type) :
            case 'number': return 4;
            case 'select': return 15;
            case 'currency': return 19;
            case 'integer': return 24;
            default: return 'Not field type identified';
        endswitch;
    }

	public static function getClass($class) {
    	switch ($class) :
		    case 'question': return 1;
		    case 'subquestion': return 2;
			default: return 'Not class question identified';
		endswitch;
    }

	public static function getQuestionsByForm(Request $request)
	{
		$query = PreguntaEncuesta::query();
		$query->select('pregunta_encuesta.*', 'ver_preg_encuesta.numero_pregunta_version as numero_pregunta_encuesta', 'pregunta.cor_codigo_pregunta_encuesta as pregunta_padre', 'pregunta.codigo_opcion_encuesta', 'sigla_moneda', 'ver_preg_encuesta.clase_pregunta_encuesta');
		$query->join('core.ver_preg_encuesta', 'pregunta_encuesta.codigo_pregunta_encuesta', '=', 'ver_preg_encuesta.codigo_pregunta_encuesta');
		$query->join('core.version_encuesta', 'ver_preg_encuesta.codigo_version_encuesta', '=', 'version_encuesta.codigo_version_encuesta');

		$query->leftJoin('core.subpregunta_encuesta as pregunta', function($join) {
			$join->on('pregunta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
			$join->on('pregunta.codigo_version_encuesta', '=', 'ver_preg_encuesta.codigo_version_encuesta');
		});
		$query->leftJoin('core.moneda', 'pregunta_encuesta.codigo_moneda', '=', 'moneda.codigo_moneda');

		if($request->has('formulario')){
			$query->where('pregunta_encuesta.codigo_encuesta', '=', $request->formulario);
		}

		if($request->has('grupo')){
			$query->where('pregunta_encuesta.codigo_grupo_pregunta_encuesta', '=', $request->grupo);
		}

		if($request->has('version')){
			$query->where('version_encuesta.codigo_version_encuesta', '=', $request->version);
		}

		$query->where('pregunta_encuesta.codigo_estado', '=', Estado::getState('active'));
		$query->where('ver_preg_encuesta.codigo_estado', '=', Estado::getState('active'));

		// Get total posts
		$total_entries = $query->get()->count();

		// Order by
		$query->orderBy('ver_preg_encuesta.numero_pregunta_version', 'asc');
		$query->orderBy('pregunta.orden_subpregunta_encuesta', 'desc');
		$query->orderBy('pregunta_encuesta.codigo_pregunta_encuesta', 'asc');

		// $arQuestions = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();
		$arQuestions = $query->get();
		$items = [];
		foreach ($arQuestions as $question) {
			$object = new \stdClass();
			$object->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
			$object->texto_pregunta_encuesta = $question->texto_pregunta_encuesta;
			$object->texto_opcional_pregunta = $question->texto_opcional_pregunta;
			$object->tipo_pregunta_encuesta = $question->tipo_pregunta_encuesta;
			$object->tipo_campo_pregunta = $question->tipo_campo_pregunta;
			$object->opcional_pregunta_encuesta = $question->opcional_pregunta_encuesta;
			$object->clase_pregunta_encuesta = $question->clase_pregunta_encuesta;
			$object->codigo_grupo_pregunta_encuesta = $question->codigo_grupo_pregunta_encuesta;
			$object->numero_pregunta_encuesta = $question->numero_pregunta_encuesta;
			$object->longitud_pregunta_encuesta = $question->longitud_pregunta_encuesta;
			$object->puntaje_pregunta_encuesta = $question->puntaje_pregunta_encuesta;
			$object->puntaje_pregunta_encuesta = $question->puntaje_pregunta_encuesta;
			$object->periodo_pregunta_encuesta = $question->periodo_pregunta_encuesta;

			$object->subpregunta_pregunta = $question->subpregunta_pregunta;
			$object->pregunta_padre = $question->pregunta_padre;
			$object->codigo_opcion_encuesta = $question->codigo_opcion_encuesta;

			// Only matriz titile of left options
			$object->titulo_opciones_pregunta = $question->titulo_opciones_pregunta;

			// Currency questions
			$object->codigo_moneda = $question->codigo_moneda;
			$object->sigla_moneda = $question->sigla_moneda;

			// Options questions closed, unique or mulplique answer (y-axis)
			$options = [];
			if(in_array($question->tipo_pregunta_encuesta, [self::getType('single'), self::getType('multiple'), self::getType('matriz')])) {
				// Choices closed questions
				$arChoices = $question->choices()->where('codigo_estado', Estado::getState('active'))->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))->orderBy('orden_opcion_encuesta', 'asc')->orderBy('codigo_opcion_encuesta', 'asc')->get();

				if($arChoices->count() > 0) {
					foreach ($arChoices as $choice) {
						$choiceItem = new \stdClass();
						$choiceItem->codigo_opcion_encuesta = $choice->codigo_opcion_encuesta;
						$choiceItem->texto_opcion_encuesta = $choice->texto_opcion_encuesta;
						$choiceItem->calculado_opcion_encuesta = $choice->calculado_opcion_encuesta;
						$choiceItem->referencia_opcion_encuesta = $choice->referencia_opcion_encuesta;
						$choiceItem->tipo_campo_opcion = $choice->tipo_campo_opcion;
						if($choice->calculado_opcion_encuesta == true){
							$choiceItem->formula_opcion_encuesta = $choice->formula_opcion_encuesta;
						}

						// Options field select in matriz
						$choiceItem->opciones = [];
						if( in_array($choice->tipo_campo_opcion , [self::getTypeField('select')]) ) {
							$choiceItem->opciones = $choice->choices()->select('codigo_item_opcion_encuesta', 'nombre_item_opcion_encuesta')->where('codigo_estado', Estado::getState('active'))->get();
						}

						$options[] = $choiceItem;
					}
				}
			}
			$object->opciones = $options;

			// Options questions matriz (x-axis)
			$campos_opciones = [];
			if(in_array($question->tipo_pregunta_encuesta, [self::getType('matriz')])) {
				// Choices closed questions
				$arChoices = $question->choices()->where('codigo_estado', Estado::getState('active'))->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'))->orderBy('orden_opcion_encuesta', 'asc')->orderBy('codigo_opcion_encuesta', 'asc')->get();
				if($arChoices->count() > 0) {
					foreach ($arChoices as $choice) {
						$choiceItem = new \stdClass();
						$choiceItem->codigo_opcion_encuesta = $choice->codigo_opcion_encuesta;
						$choiceItem->texto_opcion_encuesta = $choice->texto_opcion_encuesta;
						$choiceItem->calculado_opcion_encuesta = $choice->calculado_opcion_encuesta;
						$choiceItem->referencia_opcion_encuesta = $choice->referencia_opcion_encuesta;
						$choiceItem->tipo_campo_opcion = $choice->tipo_campo_opcion;
						if($choice->calculado_opcion_encuesta == true){
							$choiceItem->formula_opcion_encuesta = $choice->formula_opcion_encuesta;
						}

						// Options field select in matriz
						$choiceItem->opciones = [];
						if( in_array($choice->tipo_campo_opcion , [self::getTypeField('select')]) ) {
							$choiceItem->opciones = $choice->choices()->select('codigo_item_opcion_encuesta', 'nombre_item_opcion_encuesta')->where('codigo_estado', Estado::getState('active'))->get();
						}

						$campos_opciones[] = $choiceItem;
					}
				}
			}
			$object->campos_opciones = $campos_opciones;

			if(in_array($question->tipo_pregunta_encuesta, [self::getType('upload')])) {
				$config = new \stdClass();
				$config->minWidthImg = $question->ancho_pregunta_encuesta;
				$config->minHeightImg = $question->alto_pregunta_encuesta;

				$object->upload_config = $config;
			}
			$items[] = $object;
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $items;
		return $response;
	}

   	/**
	 * Defining Relations
	*/
    public function choices()
    {
        return $this->hasMany('App\Models\Core\OpcionPreguntaEncuesta', 'codigo_pregunta_encuesta', 'codigo_pregunta_encuesta');
    }
}
