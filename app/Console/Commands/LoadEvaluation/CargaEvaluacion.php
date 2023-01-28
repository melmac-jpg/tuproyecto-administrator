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

        //$code_evaluation = $assignment->codigo_evaluacion_emprendimiento;
        $id_evaluation = $assignment->codigo_evaluacion_emprendimiento;
        $data = $data_for_evaluation->answers_form_evaluation;

        // get items
        $items = ItemEvaluacionEmprendimiento::where('codigo_estado' , Estado::getState('active'))->orderBy('codigo_item_evaluacion', 'asc')->get();

        $answers = [];
        $response = new \stdClass();
        DB::beginTransaction();
        try {
                $evaluation_result->fecha_resultado_evaluacion = date('Y-m-d');
                $evaluation_result->hora_resultado_evaluacion = date('H:i:s');
                $evaluation_result->comentario_resultado_evaluacion = $data['comentario'];
                //$evaluation_result->save();

                foreach ($items as $item)
                {
                    //if($data->has($item->codigo_item_evaluacion))
                    if(array_key_exists($item->codigo_item_evaluacion, $data))
                    {
                        Log::info("entro");
                        Log::info($data);
                        Log::info($item->codigo_item_evaluacion);
                        Log::info($item->codigo_grup_opc_eval_pregunta);

						$choice = OpcionEvaluacionPregunta::where('codigo_grup_opc_eval_pregunta', '=', $item->codigo_grup_opc_eval_pregunta)->get();
                        /* if(!$choice instanceof OpcionEvaluacionPregunta)
                        {
							die;
                        } */
Log::info("*******choice**********");
Log::info($choice);
die;
                        //evalItemEntrepreneurship => eval_item_entrepreneurship
                        $eval_item_entrepreneurship = EvaluacionItemEmprendimiento::where('evaluacion_item_emprendimiento.codigo_resultado_evaluacion', $evaluation_result->codigo_resultado_evaluacion)
                        ->where('evaluacion_item_emprendimiento.codigo_item_evaluacion', $item->codigo_item_evaluacion)->first();

                        if(!$eval_item_entrepreneurship instanceof EvaluacionItemEmprendimiento) {
                            // evaluation Item Entrepreneurship
                            $eval_item_entrepreneurship = new EvaluacionItemEmprendimiento();
                            $eval_item_entrepreneurship->codigo_resultado_evaluacion = $evaluation_result->codigo_resultado_evaluacion;
                            $eval_item_entrepreneurship->codigo_estado = Estado::getState('active');
                            $eval_item_entrepreneurship->codigo_item_evaluacion = $item->codigo_item_evaluacion;
                        }

                        $eval_item_entrepreneurship->puntaje_resul_eval_empren = $choice->valor_opc_eval_pregunta;
                        $eval_item_entrepreneurship->valor_evaluacion_item = $choice->codigo_opc_eval_pregunta;
                        Log::info($eval_item_entrepreneurship);
                        die;
                        //$eval_item_entrepreneurship->save();
                    }else {
                        continue;
                    }
                }

                // Set state evaluation
                $assignment->codigo_estado = Estado::getState('evaluated');
                $assignment->save();

                // callback
				$evalEntrepreneurship->callback($register, $code_evaluation);

				// Validate if is attach

				if (!empty(RegistroSesion::getInstitutionEvalTem()) && RegistroSesion::getInstitutionEvalTem() != null) {
					// Evaluation Item Entrepreneurship
					$evalItemEntrepreneurship = new EvaluacionItemEmprendimiento();
					$evalItemEntrepreneurship->codigo_resultado_evaluacion = $evalEntrepreneurship->codigo_resultado_evaluacion;
					$evalItemEntrepreneurship->codigo_estado = Estado::getState('active');
					$evalItemEntrepreneurship->codigo_item_evaluacion = $item->codigo_item_evaluacion;
					$evalItemEntrepreneurship->comentario_evaluacion_item = RegistroSesion::getInstitutionEvalTem();
					$evalItemEntrepreneurship->save();

					$request->session()->put('_inst_evaluation_temp', null);
				}

                // Prepare response
                $response = AsignacionJurado::buildEvaluation(AsignacionJurado::getDataEvaluation($assignment->codigo_asignacion_jurado));
                $response->success = true;
                $response->message = transtp('evaluations.success');

                activity()
						->performedOn($assignment)
						->withProperties([
							'attributes' => [
								'project' => $user_project->nombre_usuario
							] ])
						->log('activitylog.assign.evaluated');

				//se hace llamado de método con codigo de respuesta
				ResultadoEvaluacionEmprendimiento::sendNotificationsOfEvaluation($data, $user_project, $register->codigo_registro_convocatoria);

				// Commit Transaction
				DB::commit();

            }catch(\Exception $e){
                    DB::rollback();
                    Log::error($e->getMessage());
                    return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
            }
	}
}
