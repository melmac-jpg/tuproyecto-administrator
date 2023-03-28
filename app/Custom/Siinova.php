<?php

namespace App\Custom;

use App\Models\Core\ItemOpcionEncuesta;
use function foo\func;
use Illuminate\Support\Collection;

use App\Models\Core\Estado,
	App\Models\Core\RegistroFaseUsuario,
	App\Models\Core\ResultadoEvaluacionEmprendimiento,
	App\Models\Seguridad\Usuario;

use App, Auth, Datatables, DB, Input, Lang, Log, SendEmail, Storage, TuProyecto;

class Siinova
{
	public static $id_convocatory = 652; //Convocatoria Diagnóstico
    public static $id_evaluation = 30; //Evaluación Diagnóstico
	public static $id_institution = 62;//Institucion siinova
	public static $id_phase = 367; //Fase registro convocatoria diagnóstico

    //Fomento a la innovacion

    /**
     * Innovación conceptual y focalizada => 58
     * Fomento a la innovacion => 59
     * Condición de la innovacion => 60
     * Innovación colaborativa => 61
     * Categoria de innovacion de la empresa / organizacion => 62
     * @param $id_group
     */

	public static $id_group = [58, 59, 60, 61, 62];

    public static function getUserPhaseRecord($id_entity)
    {
        $institution = self::$id_institution;
        $evaluation = self::$id_evaluation;

        $query = ResultadoEvaluacionEmprendimiento::query();
        $query->join('core.asignacion_jurado as aj', 'aj.codigo_asignacion_jurado', '=', 'resultado_evaluacion_emprendimiento.codigo_asignacion_jurado');
        $query->join('core.registro_fase_usuario as rf', 'rf.codigo_registro_fase_usuario', '=', 'aj.codigo_registro_fase_usuario');
        $query->where('rf.codigo_usuario', $id_entity);
        $query->orderBy('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion','desc');
        $data = $query->first();
        return self::getScoring($id_entity, $data);
    }

    private static function getScoring($id_entity, $data)
    {
        if ( !is_null($data) ) {

            $query = ResultadoEvaluacionEmprendimiento::query();
            $query->select('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion','opc_eval_pregunta.nombre_opc_eval_pregunta as respuesta', 'grup_opc_eval_pregunta.nombre_grup_opc_eval_pregunta',
                'opc_eval_pregunta.valor_opc_eval_pregunta as puntaje', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');
            $query->join('core.evaluacion_item_emprendimiento', 'evaluacion_item_emprendimiento.codigo_resultado_evaluacion', '=', 'resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion');
            $query->join('core.item_evaluacion_emprendimiento', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', '=', 'evaluacion_item_emprendimiento.codigo_item_evaluacion');
            $query->join('core.opc_eval_pregunta', 'opc_eval_pregunta.codigo_opc_eval_pregunta', '=', 'evaluacion_item_emprendimiento.valor_evaluacion_item');
            $query->join('core.grup_opc_eval_pregunta', 'grup_opc_eval_pregunta.codigo_grup_opc_eval_pregunta', '=', 'item_evaluacion_emprendimiento.codigo_grup_opc_eval_pregunta');
            $query->where('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion', $data->codigo_resultado_evaluacion);
            $query->whereIn('item_evaluacion_emprendimiento.codigo_grupo_item_eval', self::$id_group);
            $query->orderBy('item_evaluacion_emprendimiento.codigo_item_evaluacion','ASC');
            $answers = $query->get();

            return $answers;

        }
        else {
            return false;
        }
	}
}
