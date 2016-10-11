<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Collection;

use App\Models\Core\Estado, App\Models\Core\PreguntaEncuesta;

class RespuestaEncuesta extends Model
{
    protected $table = 'core.respuesta_encuesta';

    protected $primaryKey = 'codigo_respuesta_encuesta';

    public static function buildAnswer(Collection $arAnswers, $tipo_pregunta, $codigo_pregunta)
    {       
        $respuesta = null;
        switch ($tipo_pregunta) {
            case PreguntaEncuesta::getTypeQuestion('open'):
                $filter = $arAnswers->where('codigo_pregunta_encuesta', $codigo_pregunta)->first();
                $respuesta = $filter['texto_respuesta_encuesta'];
            break;

            case PreguntaEncuesta::getTypeQuestion('single'):
                $filter = $arAnswers->where('codigo_pregunta_encuesta', $codigo_pregunta)->first();
                $respuesta = $filter['codigo_opcion_encuesta'];
            break;

            case PreguntaEncuesta::getTypeQuestion('multiple'):
                $answers = [];
                $filter = $arAnswers->where('codigo_pregunta_encuesta', $codigo_pregunta);
                foreach ($filter as $answer) {
                    $answers[] = $answer->codigo_opcion_encuesta;
                }
                $respuesta = $answers;
            break;

            case PreguntaEncuesta::getTypeQuestion('upload'):
                $filter = $arAnswers->where('codigo_pregunta_encuesta', $codigo_pregunta)->first();
                $respuesta = $filter['texto_respuesta_encuesta'];
            break;

            case PreguntaEncuesta::getTypeQuestion('matriz'):
                $answers = [];
                $filter = $arAnswers->where('codigo_pregunta_encuesta', $codigo_pregunta);
                foreach ($filter as $answer) {
                    $answers["{$answer->codigo_opcion_encuesta}_{$answer->cor_codigo_opcion_encuesta}"] = $answer->texto_respuesta_encuesta;
                }
                $respuesta = $answers;
            break;
        }
        return $respuesta;
    }

    public static function getUserResponseSurvey($user_code, $survey_code){
    	return RespuestaEncuesta::select(
    			'pe.codigo_pregunta_encuesta as question_id',
    			'pe.tipo_pregunta_encuesta as question_type',
    			'pe.clase_pregunta_encuesta as question_class',
    			'pe.tipo_campo_pregunta as field_type',
    			'pe.texto_pregunta_encuesta as question',
    			'respuesta_encuesta.texto_respuesta_encuesta as answer',
    			'ro.texto_opcion_encuesta as text_option_y',
                'ro.puntaje_opcion_encuesta as score_option',
    			'oex.texto_opcion_encuesta as text_option_x',
                'respuesta_encuesta.codigo_opcion_encuesta as option_code_y',
                'respuesta_encuesta.cor_codigo_opcion_encuesta as option_code_x'
    		)
    		->join('core.pregunta_encuesta as pe','respuesta_encuesta.codigo_pregunta_encuesta','=','pe.codigo_pregunta_encuesta')
    		->leftjoin('core.opcion_encuesta as ro','respuesta_encuesta.codigo_opcion_encuesta','=','ro.codigo_opcion_encuesta')
    		->leftjoin('core.opcion_encuesta as oex','respuesta_encuesta.cor_codigo_opcion_encuesta','=','oex.codigo_opcion_encuesta')
            ->where('respuesta_encuesta.codigo_usuario', '=', $user_code)
            ->where('pe.codigo_encuesta', '=', $survey_code)
            ->where('pe.codigo_estado', '=', Estado::getState('active'))
            ->orderby('pe.numero_pregunta_encuesta','ASC')
            ->get();
    }
}
