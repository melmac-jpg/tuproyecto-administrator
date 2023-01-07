<?php

namespace App\Console\Commands\Ruta;

use TuProyecto, DB, Log;
use App\Models\Core\Encuesta,
    App\Models\Core\Estado,
    App\Models\Seguridad\Usuario,
    App\Models\Core\UsuarioEncuesta,
    App\Models\Core\PreguntaEncuesta,
    App\Models\Core\RespuestaEncuesta,
    App\Models\Core\OpcionPreguntaEncuesta;

class CargaEncuesta
{
    /**
	 * Guarda respuestas del formulario de convocatoria.
	 *
	 * @param  object  $data
	 * @return \Illuminate\Http\Response
	 */
	public function store($data)
	{dd($data);

        $survey = Encuesta::find($data->codigo_encuesta);
        if(!$survey instanceof Encuesta) {
            $message = 'no se encuentra la encuesta de codigo: ' . $data->codigo_encuesta;
            Log::error(sprintf('%s:%s', 'EncuestaController update', $message));
            throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "No se encuentra Encuesta"));
        }


        $response = new \stdClass();
        $response->message = $survey->respuesta_encuesta;

        $answers = [];
        //preguntas configuradas para la encuesta
        //el cual es un collection
        $questions = $survey->questions()
                            ->where('pregunta_encuesta.codigo_estado', Estado::getState('active'))
                            ->get();

        if($questions->count()) {

            // Custom actions before insert survey
            try {
                // Resources
                $userSurvey = $user = null;

                // Before
                // $result = $survey->before($data);
                // if(!$result->success){
                //     Log::error(sprintf('%s:%s', 'CargaEncuesta store', $result->data));
                //     return response()->json(['success' => false, 'errors' => $result->data]);
                // }

                //buscar usuario por codigo usuario
                $user = Usuario::find($codigo_usuario);
                if(!$user instanceof Usuario) {
                    throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "no se encuesta usuario $codigo_usuario"));
                }


                // // User auto
                // if(!$user instanceof Usuario) {
                //     // Define user response survey
                //     $user = Auth::check() ? ((isset($result->data) && $result->data instanceof Usuario) ? $result->data : Auth::user()) : $result->data;
                //     if(!$user instanceof Usuario) {
                //         throw new \Exception(sprintf('%s:%s', 'EncuestaController update', "Usuario no identificado para encuesta"));
                //     }
                // }



                // Usuario encuesta
                // if($request->has('codigo_usuario_encuesta')) {
                //     // Decrypt src-params
                //     list($codigo_usuario_encuesta) = TuProyecto::decryptSrcParams($request->codigo_usuario_encuesta);
                //     if(!$codigo_usuario_encuesta || !is_numeric($codigo_usuario_encuesta)) {
                //         throw new \Exception(sprintf('%s:%s', 'Encuesta usuario encuesta', "decryptSrcParams codigo_usuario_encuesta $codigo_usuario_encuesta"));
                //     }

                //     $userSurvey = UsuarioEncuesta::find($codigo_usuario_encuesta);
                //     $user = Usuario::find($userSurvey->codigo_usuario);

                // }else{
                    $resource = $survey->getResource($data);

                    if(is_null($resource->resource) || is_null($resource->module)) {
                        throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "No es posible definir modulo ($resource->resource) y recurso ($resource->module)"));
                    }

                    $userSurvey = UsuarioEncuesta::where('codigo_encuesta', $survey->codigo_encuesta)
                                                    ->where('codigo_usuario', $user->codigo_usuario)
                                                    ->where('codigo_modulo', $resource->module)
                                                    ->where('id_recurso', $resource->resource)
                                                    ->where('codigo_estado', Estado::getState('active'))
                                                    ->first();
                    if(!$userSurvey instanceof UsuarioEncuesta) {
                        $userSurvey = new UsuarioEncuesta;
                        $userSurvey->codigo_encuesta = $survey->codigo_encuesta;
                        $userSurvey->codigo_usuario = $user->codigo_usuario;
                        $userSurvey->codigo_modulo = $resource->module;
                        $userSurvey->id_recurso = $resource->resource;
                        $userSurvey->codigo_estado = Estado::getState('active');
                        $userSurvey->fecha_usuario_encuesta = date('Y-m-d');
                        $userSurvey->hora_usuario_encuesta = date('H:i:s');
                        $userSurvey->save();
                    }
                // }


                if(!$userSurvey instanceof UsuarioEncuesta) {
                    throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "No es posible definir usuario encuesta"));
                }


                // if ($survey->redirect_encuesta) {
                //     $response->redirect_to = $survey->redirect_encuesta ?: null;
                // }

                // if ($survey->redireccion_usuario) {
                //     $response->redirect = $survey->redireccion_usuario;

                //     switch ($survey->codigo_orientacion_encuesta) {
                //         case 1:
                //             $response->orientacion = 'Entidades';
                //             $response->url_redirect = 'proyecto/'.$user->nickname_usuario.'/convocatorias#project-programs';
                //             break;
                //         case 2:
                //             $response->orientacion = 'Personas';
                //             $response->url_redirect = 'usuario/'.$user->nickname_usuario.'/convocatorias';
                //             break;
                //     }
                // } else {
                //     $response->redirect = false;
                // }


                // Validations
                // $result = $survey->validate($userSurvey, $request->all());

                //validaciones a formulario /aqui no es necesario
                // if(!$result->success){
                //     Log::error(sprintf('%s:Invalid Survey! %s', 'EncuestaController update',  $result->error));
                //     return response()->json(['success' => false,  'errors' => $result->error]);
                // }
            }catch(\Exception $e){
                Log::error(sprintf('%s:%s', 'EncuestaController update', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
            }

            // Init save survey
            DB::beginTransaction();
            try {
                foreach ($questions as $question)
                {

                    // Prepare answer response
                    $answerResponse = new \stdClass();
                    $answerResponse->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;

                    switch ($question->tipo_pregunta_encuesta) {
                        // Case open questions
                        case PreguntaEncuesta::getType('open'):
                            if($data->has($question->codigo_pregunta_encuesta))
                            {
                                $answer = new RespuestaEncuesta;
                                $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                $answer->codigo_usuario = $user->codigo_usuario;

                                //actualiza o guarda estos campos para respuesta
                                $answer->codigo_estado = Estado::getState('active');
                                $answer->texto_respuesta_encuesta = trim($data->$question->codigo_pregunta_encuesta);
                                $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                $answer->hora_respuesta_encuesta = date('H:i:s');
                                $answer->save();

                                // Add answer response
                                $answerResponse->respuesta = $answer->texto_respuesta_encuesta;
                                $answers[] = $answerResponse;
                            }
                        break;

                        // Case single questions
                        case PreguntaEncuesta::getType('single'):
                            if($request->has(sprintf("pregunta_%s_opcion", $question->codigo_pregunta_encuesta)))
                            {
                                $choice = OpcionPreguntaEncuesta::find($request->input(sprintf("pregunta_%s_opcion", $question->codigo_pregunta_encuesta)));
                                if(!$choice instanceof OpcionPreguntaEncuesta) {
                                    throw new \Exception(sprintf('%s:%s', 'EncuestaController update', "Error recuperando opción para $question->codigo_pregunta_encuesta single"));
                                }

                                $answer = RespuestaEncuesta::where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                                ->where('codigo_usuario', $user->codigo_usuario)
                                                                ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                                ->first();
                                if(!$answer instanceof RespuestaEncuesta) {
                                    $answer = new RespuestaEncuesta;
                                    $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                    $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                    $answer->codigo_usuario = $user->codigo_usuario;
                                }
                                $answer->codigo_estado = Estado::getState('active');
                                $answer->codigo_opcion_encuesta = $choice->codigo_opcion_encuesta;
                                $answer->puntaje_respuesta_encuesta = $choice->puntaje_opcion_encuesta;
                                $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                $answer->hora_respuesta_encuesta = date('H:i:s');
                                $answer->save();

                                // Add answer response
                                $answerResponse->respuesta = $answer->codigo_opcion_encuesta;
                                $answers[] = $answerResponse;
                            }
                        break;

                        // Case multiple questions
                        case PreguntaEncuesta::getType('multiple'):
                            $choices = $question->choices()->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                                            ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))
                                                            ->get();
                            $flag = true;

                            $answerChoices = [];
                            foreach ($choices as $choice) {
                                if($request->has(sprintf("pregunta_%s_opcion_%s", $question->codigo_pregunta_encuesta, $choice->codigo_opcion_encuesta))) {
                                    if($flag){
                                        $answer = RespuestaEncuesta::where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                                        ->where('codigo_usuario', $user->codigo_usuario)
                                                                        ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                                        ->delete();
                                        $flag = false;
                                    }
                                    $answer = new RespuestaEncuesta;
                                    $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                    $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                    $answer->codigo_usuario = $user->codigo_usuario;
                                    $answer->codigo_estado = Estado::getState('active');
                                    $answer->codigo_opcion_encuesta = intval($request->input(sprintf("pregunta_%s_opcion_%s", $question->codigo_pregunta_encuesta, $choice->codigo_opcion_encuesta)));
                                    $answer->puntaje_respuesta_encuesta = $choice->puntaje_opcion_encuesta;
                                    $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                    $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                    $answer->hora_respuesta_encuesta = date('H:i:s');
                                    $answer->save();

                                    $answerChoices[] = $answer->codigo_opcion_encuesta;
                                }
                            }

                        //     // Add answer response
                            if(count($answerChoices) > 0) {
                                $answerResponse->respuesta = $answerChoices;
                                $answers[] = $answerResponse;
                            }
                        break;

                        case PreguntaEncuesta::getType('upload'):
                            if($request->has("pregunta_$question->codigo_pregunta_encuesta")) {
                                $answer = RespuestaEncuesta::where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                                ->where('codigo_usuario', $user->codigo_usuario)
                                                                ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                                ->first();

                                if(!$answer instanceof RespuestaEncuesta) {
                                    $answer = new RespuestaEncuesta;
                                    $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                    $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                    $answer->codigo_usuario = $user->codigo_usuario;
                                }
                                $answer->codigo_estado = Estado::getState('active');
                                $answer->texto_respuesta_encuesta = $request->input("pregunta_$question->codigo_pregunta_encuesta");
                                $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                $answer->hora_respuesta_encuesta = date('H:i:s');
                                $answer->save();

                                // Add answer response
                                $answerResponse->respuesta = $answer->texto_respuesta_encuesta;
                                $answers[] = $answerResponse;

                                if(in_array($question->tipo_campo_pregunta, [Encuesta::getFieldType('file')])) {

                                    // Prepare filename
                                    $filename = explode('/', $request->input("pregunta_$question->codigo_pregunta_encuesta"));
                                    $attachedAnswer = AdjuntoRespuestaEncuesta::where('codigo_respuesta_encuesta', $answer->codigo_respuesta_encuesta)->first();
                                    if(!$attachedAnswer instanceof AdjuntoRespuestaEncuesta) {
                                        // Adjunto
                                        $attached = new Adjunto();
                                        $attached->codigo_tipo_adjunto = TipoAdjunto::getTypeAttached('document');
                                        $attached->nombre_adjunto = urldecode(end($filename));
                                        $attached->direccion_adjunto = $request->input("pregunta_$question->codigo_pregunta_encuesta");
                                        $attached->fecha_adjunto = date('Y-m-d H:i:s');
                                        $attached->save();

                                        // Adjunto Usuario
                                        $attachedAnswer = new AdjuntoRespuestaEncuesta;
                                        $attachedAnswer->codigo_adjunto = $attached->codigo_adjunto;
                                        $attachedAnswer->codigo_respuesta_encuesta = $answer->codigo_respuesta_encuesta;
                                        $attachedAnswer->codigo_estado = Estado::getState('active');
                                        $attachedAnswer->save();
                                    }else{

                                        $attached = Adjunto::find($attachedAnswer->codigo_adjunto);
                                        if($attached instanceof Adjunto){
                                            $attached->nombre_adjunto = urldecode(end($filename));
                                            $attached->direccion_adjunto = $request->input("pregunta_$question->codigo_pregunta_encuesta");
                                            $attached->save();
                                        }
                                    }
                                }
                            }
                        break;

                        case PreguntaEncuesta::getType('matriz'):
                            // Y-Axis
                            $choices = $question->choices()->where('opcion_encuesta.codigo_estado', Estado::getState('active'))->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))->get();

                            // X-Axis
                            $fields = $question->choices()->where('opcion_encuesta.codigo_estado', Estado::getState('active'))->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'))->get();

                            $answersMatriz = [];
                            foreach ($choices as $choice) {
                                foreach ($fields as $field) {
                                    if( $request->has(sprintf("pregunta_%s_opcion_%s_campo_%s", $question->codigo_pregunta_encuesta, $choice->codigo_opcion_encuesta, $field->codigo_opcion_encuesta)) ) {

                                        $answer = RespuestaEncuesta::where('codigo_usuario', $user->codigo_usuario)->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->where('codigo_opcion_encuesta', $choice->codigo_opcion_encuesta)->where('cor_codigo_opcion_encuesta', $field->codigo_opcion_encuesta)->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)->first();
                                        if(!$answer instanceof RespuestaEncuesta) {
                                            $answer = new RespuestaEncuesta;
                                            $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                            $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                            $answer->codigo_usuario = $user->codigo_usuario;
                                            $answer->codigo_opcion_encuesta = $choice->codigo_opcion_encuesta;
                                            $answer->cor_codigo_opcion_encuesta = $field->codigo_opcion_encuesta;
                                        }
                                        $answer->codigo_estado = Estado::getState('active');
                                        $answer->texto_respuesta_encuesta = $request->get(sprintf("pregunta_%s_opcion_%s_campo_%s", $question->codigo_pregunta_encuesta, $choice->codigo_opcion_encuesta, $field->codigo_opcion_encuesta));
                                        $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                        $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                        $answer->hora_respuesta_encuesta = date('H:i:s');
                                        $answer->save();

                                        $answersMatriz["{$choice->codigo_opcion_encuesta}_{$field->codigo_opcion_encuesta}"] = $answer->texto_respuesta_encuesta;
                                    }
                                }
                            }

                            // Add answer response
                            if(count($answersMatriz) > 0) {
                                $answerResponse->respuesta = $answersMatriz;
                                $answers[] = $answerResponse;
                            }
                        break;
                    }
                }

                // custom actions after insert survey

                // if ($request->has('ended')) {
                    //survey es instancia de Encuesta
                    $survey->callback($user, $request, $userSurvey);
                    // DB::rollback();
                    // return response()->json(['success' => false,'errors' => 'Prueba Error: ' . $total]);
                // }

                // if($survey->tipo_porcentaje_avance == Encuesta::getAdvanceType('questions')) {
                //     if(Auth::check() && $userSurvey instanceof UsuarioEncuesta) {
                //         $response->total_respuestas_padre = $userSurvey->answers( ($userSurvey instanceof UsuarioEncuesta && $userSurvey->codigo_estado == Estado::getState('complete')) ? $userSurvey->codigo_version_encuesta : $survey->codigo_version_encuesta );
                //     }
                // }

                // $response->success = true;
                // $response->respuestas = $answers;


                // Commit Transaction
                //DB::commit();


                // if ($request->has('ended')) {
                    // $survey->afterApplyDiagnostic($user, $request, $userSurvey);
                    //Add evaluador automaticamente cuando se registra,  validamos si codigo_convocatoria existe
                    //para determinar si se està postulando a convocatoria
                    // if($request->has('codigo_convocatoria')){
                    //     $this->evaluatorAssignment($userSurvey);
                    // }
                    // DB::commit();

                    // DB::rollback();
                    // return response()->json(['success' => false,'errors' => 'Prueba Error: '.$respuesta]);
                // }

                DB::commit();

                // DB::rollback();
                // return response()->json(['success' => false,'errors' => trans('app.exception')]);
                return response()->json($response);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'EncuestaController update', $e->getMessage()));
                return response()->json(['success' => false,'errors' => trans('app.exception')]);
            }
        }
        Log::error(sprintf('%s:%s', 'EncuestaController update', 'Recurso no encontrado'));
	}
}