<?php

namespace App\Console\Commands\LoadEvaluation;

use TuProyecto, SendEmail, Auth, DB, Log, Lang, App;

use App\Models\Core\AsignacionJurado,
    App\Models\Core\Estado,
    App\Models\Core\EvaluacionEmprendimiento,
    App\Models\Core\EvaluacionItemEmprendimiento,
    App\Models\Core\ItemEvaluacionEmprendimiento,
    App\Models\Core\OpcionEvaluacionPregunta,
    App\Models\Core\ResultadoEvaluacionEmprendimiento,

    App\RegistroSesion,
    App\Usuario,
    App\Convocatoria,
    App\RegistroFaseUsuario,
    App\DatoEntidad,
    App\Entidad,
    App\UsuarioInstitucion,
    App\CategoriaProyecto;

class CargaEvaluacion
{

	/**
	 * Update the specified resource in storage.
	 *
	 * @param  \Illuminate\Http\Request  $request
	 * @param  int  $id
	 * @return \Illuminate\Http\Response
	 */
	public static function update($data_for_evaluation)
	{
        Log::info("Cargando datos de evaluación...procesando....");
        $data = $data_for_evaluation->answers_form_evaluation;

        // assignment
		$assignment = AsignacionJurado::select('asignacion_jurado.*', 'fase.codigo_evaluacion_emprendimiento')
            ->join('core.registro_fase_usuario', 'registro_fase_usuario.codigo_registro_fase_usuario', '=', 'asignacion_jurado.codigo_registro_fase_usuario')
            ->join('core.fase', 'fase.codigo_fase', '=', 'registro_fase_usuario.codigo_fase')->find($data_for_evaluation->codigo_asignacion_jurado);

        if(!$assignment instanceof AsignacionJurado) {
	        Log::critical("FATAL ERROR.");
            die;
		}

        $entrepreneurship_evaluation = EvaluacionEmprendimiento::find($assignment->codigo_evaluacion_emprendimiento);

		if(!$entrepreneurship_evaluation instanceof EvaluacionEmprendimiento){
            Log::critical("FATAL ERROR.");
            die;
		}

		//evaluation evalEntrepreneurship evaluation_result
        $evaluation_result = ResultadoEvaluacionEmprendimiento::where('codigo_asignacion_jurado', $assignment->codigo_asignacion_jurado)->first();

        if(!$evaluation_result instanceof ResultadoEvaluacionEmprendimiento) {
			$evaluation_result = new ResultadoEvaluacionEmprendimiento;
			$evaluation_result->codigo_estado = Estado::getState('active');
			$evaluation_result->codigo_usuario =  $data_for_evaluation->id_user_evaluator;
			$evaluation_result->codigo_asignacion_jurado = $assignment->codigo_asignacion_jurado;
			$evaluation_result->codigo_evaluacion_emprendimiento = $assignment->codigo_evaluacion_emprendimiento;
		}

        // get items
        $items = ItemEvaluacionEmprendimiento::where('codigo_estado' , Estado::getState('active'))->orderBy('codigo_item_evaluacion', 'asc')->get();

        $answers = [];
        $response = new \stdClass();
        DB::beginTransaction();
        try {
                $evaluation_result->fecha_resultado_evaluacion = date('Y-m-d');
                $evaluation_result->hora_resultado_evaluacion = date('H:i:s');
                $evaluation_result->comentario_resultado_evaluacion = $data['comentario'];
                $evaluation_result->save();

                foreach ($items as $item)
                {
                    if(array_key_exists($item->codigo_item_evaluacion, $data))
                    {
						$choice = OpcionEvaluacionPregunta::where('codigo_opc_eval_pregunta', '=', $data[$item->codigo_item_evaluacion])->first();

                        if(!$choice instanceof OpcionEvaluacionPregunta)
                        {
                            Log::critical("FATAL ERROR => No existen opciones de respuesta asociadas a la pregunta.");
							die;
                        }

                        $eval_item_entrepreneurship = EvaluacionItemEmprendimiento::where('evaluacion_item_emprendimiento.codigo_resultado_evaluacion', $evaluation_result->codigo_resultado_evaluacion)
                        ->where('evaluacion_item_emprendimiento.codigo_item_evaluacion', $item->codigo_item_evaluacion)->first();

                        if(!$eval_item_entrepreneurship instanceof EvaluacionItemEmprendimiento) {
                            // evaluation Item Entrepreneurship
                            $eval_item_entrepreneurship = new EvaluacionItemEmprendimiento();
                            $eval_item_entrepreneurship->codigo_resultado_evaluacion = $evaluation_result->codigo_resultado_evaluacion;
                            $eval_item_entrepreneurship->codigo_estado = $choice->codigo_estado;
                            $eval_item_entrepreneurship->codigo_item_evaluacion = $item->codigo_item_evaluacion;
                        }

                        $eval_item_entrepreneurship->puntaje_resul_eval_empren = $choice->valor_opc_eval_pregunta;
                        $eval_item_entrepreneurship->valor_evaluacion_item = $data[$item->codigo_item_evaluacion];
                        $eval_item_entrepreneurship->save();
                    }else {
                        continue;
                    }
                }

				//se hace llamado de método con codigo de respuesta
				//ResultadoEvaluacionEmprendimiento::sendNotificationsOfEvaluation($data, $user_project, $register->codigo_registro_convocatoria);

				// Commit Transaction
				DB::commit();
                Log::info("Se ha cargado los datos de evaluación con éxito...");
            }catch(\Exception $e){
                    DB::rollback();
                    Log::error($e->getMessage());
            }
	}
}
