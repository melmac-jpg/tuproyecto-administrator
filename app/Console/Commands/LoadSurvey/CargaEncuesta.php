<?php

namespace App\Console\Commands\LoadSurvey;

// use Illuminate\Support\Collection;
use TuProyecto, DB, Log;
use App\Models\Core\Adjunto,
    App\Models\Core\AdjuntoRespuestaEncuesta,
    App\Models\Core\AsignacionEvaluadores,
    App\Models\Core\Convocatoria,
    App\Models\Core\Encuesta,
    App\Models\Core\Estado,
    App\Models\Core\OpcionPreguntaEncuesta,
    App\Models\Core\Persona,
    App\Models\Core\PreguntaEncuesta,
    App\Models\Core\RespuestaEncuesta,
    App\Models\Core\RegistroConvocatoria,
    App\Models\Core\RegistroFaseUsuario,
    App\Models\Core\TipoAdjunto,
    App\Models\Core\UsuarioEncuesta,
    App\Models\Seguridad\Usuario,
    App\Models\Seguridad\Rol;

class CargaEncuesta
{
    /**
	 * Guarda respuestas del formulario de convocatoria.
	 *
	 * @param  object  $data = new \stdClass();
     *                 $data->codigo_usuario = $codigo_usuario;
     *                 $data->codigo_encuesta = CODIGO_ENCUESTA;
     *                 $data->codigo_convocatoria = CODIGO_CONVOCATORIA;
     *                 $data->codigo_institucion = ID_INSTITUTION;
     *                 $data->answers_form_convocatory = array();
	 * @return void
	 */
	public static function store($data)
	{

        $survey = Encuesta::find($data->codigo_encuesta);
        if(!$survey instanceof Encuesta) {
            $message = 'no se encuentra la encuesta de codigo: ' . $data->codigo_encuesta;
            Log::error(sprintf('%s:%s', 'EncuestaController update', $message));
            throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "No se encuentra Encuesta"));
        }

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

                //buscar usuario por codigo usuario
                $user = Usuario::find($data->codigo_usuario);
                if(!$user instanceof Usuario) {
                    throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "no se encuesta usuario $data->codigo_usuario"));
                }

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

                if(!$userSurvey instanceof UsuarioEncuesta) {
                    throw new \Exception(sprintf('%s:%s', 'CargaEncuesta::store', "No es posible definir usuario encuesta"));
                }

            } catch (\Exception $e){
                Log::error(sprintf('%s:%s', 'EncuestaController update', $e->getMessage()));
                throw new \Exception("Error Processing Request CargaEncuesta::store try 1");
            }

            // Init save survey
            try {
                foreach ($questions as $question)
                {
                    switch ($question->tipo_pregunta_encuesta) {
                        // Case open questions
                        case PreguntaEncuesta::getType('open'):
                            if(!empty($data->answers_form_convocatory[$question->codigo_pregunta_encuesta])) {

                                //recupera respuesta
                                $answer = RespuestaEncuesta::where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                            ->where('codigo_usuario', $user->codigo_usuario)
                                                            ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                            ->first();
                                //si no hay respuesta la creamos
                                if(!$answer instanceof RespuestaEncuesta) {
                                    $answer = new RespuestaEncuesta;
                                    $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                    $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                    $answer->codigo_usuario = $user->codigo_usuario;
                                }

                                //actualiza o guarda estos campos para respuesta
                                $answer->codigo_estado = Estado::getState('active');
                                $answer->texto_respuesta_encuesta = trim($data->answers_form_convocatory[$question->codigo_pregunta_encuesta]);
                                $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                $answer->hora_respuesta_encuesta = date('H:i:s');
                                $answer->save();

                            }
                        break;

                        // Case single questions
                        case PreguntaEncuesta::getType('single'):
                            // if(isset($request->has(sprintf("pregunta_%s_opcion", $question->codigo_pregunta_encuesta)))) {
                            if(isset($data->answers_form_convocatory[$question->codigo_pregunta_encuesta])) {

                                // $choice = OpcionPreguntaEncuesta::find($request->input(sprintf("pregunta_%s_opcion", $question->codigo_pregunta_encuesta)));
                                $choice = OpcionPreguntaEncuesta::find($data->answers_form_convocatory[$question->codigo_pregunta_encuesta]);

                                if(!$choice instanceof OpcionPreguntaEncuesta) {
                                    throw new \Exception(sprintf('%s:%s', "CargaEncuesta  case: PreguntaEncuesta::getType('single')",
                                                                "Error recuperando opción para $question->codigo_pregunta_encuesta single"));
                                }

                                //Recuperar Respuesta
                                $answer = RespuestaEncuesta::where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                                ->where('codigo_usuario', $user->codigo_usuario)
                                                                ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                                ->first();
                                //si no existe Respuesta la creamos
                                if(!$answer instanceof RespuestaEncuesta) {
                                    $answer = new RespuestaEncuesta;
                                    $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                    $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                    $answer->codigo_usuario = $user->codigo_usuario;
                                }

                                //Actualizamos o guadamos Respuesta
                                $answer->codigo_estado = Estado::getState('active');
                                $answer->codigo_opcion_encuesta = $choice->codigo_opcion_encuesta;
                                $answer->puntaje_respuesta_encuesta = $choice->puntaje_opcion_encuesta;
                                $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                $answer->hora_respuesta_encuesta = date('H:i:s');
                                $answer->save();

                            }
                        break;

                        // Case multiple questions
                        case PreguntaEncuesta::getType('multiple'):
                            $choices = $question->choices()->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                                            ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))
                                                            ->get();
                            $flag = true;

                            foreach ($choices as $choice) {
                                // if($request->has(sprintf("pregunta_%s_opcion_%s", $question->codigo_pregunta_encuesta, $choice->codigo_opcion_encuesta))) {
                                if(isset($data->answers_form_convocatory[$question->codigo_pregunta_encuesta][$choice->codigo_opcion_encuesta])) {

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
                                    $answer->codigo_opcion_encuesta = $data->answers_form_convocatory[$question->codigo_pregunta_encuesta][$choice->codigo_opcion_encuesta];
                                    $answer->puntaje_respuesta_encuesta = $choice->puntaje_opcion_encuesta;
                                    $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                    $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                    $answer->hora_respuesta_encuesta = date('H:i:s');
                                    $answer->save();

                                }
                            }

                        break;

                        case PreguntaEncuesta::getType('upload'):
                            // if($request->has("pregunta_$question->codigo_pregunta_encuesta")) {
                            //para esta respuesta se carga un string, validamos si no está vacio
                            if(!empty($data->answers_form_convocatory[$question->codigo_pregunta_encuesta])) {

                                //recuparamos Respuesta, sí existe
                                $answer = RespuestaEncuesta::where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                                ->where('codigo_usuario', $user->codigo_usuario)
                                                                ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                                ->first();
                                //si no existe Respuesta la creamos
                                if(!$answer instanceof RespuestaEncuesta) {
                                    $answer = new RespuestaEncuesta;
                                    $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                    $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                    $answer->codigo_usuario = $user->codigo_usuario;
                                }
                                //actualizamos o guargamos Respuesta
                                $answer->codigo_estado = Estado::getState('active');
                                $answer->texto_respuesta_encuesta = $data->answers_form_convocatory[$question->codigo_pregunta_encuesta];
                                $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                $answer->hora_respuesta_encuesta = date('H:i:s');
                                $answer->save();

                                if(in_array($question->tipo_campo_pregunta, [Encuesta::getFieldType('file')])) {

                                    // Prepare filename
                                    $filename = explode('/', $data->answers_form_convocatory[$question->codigo_pregunta_encuesta]);
                                    $attachedAnswer = AdjuntoRespuestaEncuesta::where('codigo_respuesta_encuesta', $answer->codigo_respuesta_encuesta)
                                                                                ->first();
                                    if(!$attachedAnswer instanceof AdjuntoRespuestaEncuesta) {
                                        // Adjunto
                                        $attached = new Adjunto();
                                        $attached->codigo_tipo_adjunto = TipoAdjunto::getTypeAttached('document');
                                        $attached->nombre_adjunto = urldecode(substr(end($filename), 0, 250));
                                        $attached->direccion_adjunto = $data->answers_form_convocatory[$question->codigo_pregunta_encuesta];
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
                                            $attached->nombre_adjunto = urldecode(substr(end($filename), 0, 250));
                                            $attached->direccion_adjunto = $data->answers_form_convocatory[$question->codigo_pregunta_encuesta];
                                            $attached->save();
                                        }
                                    }
                                }
                            }
                        break;

                        //por ahora no se utiliza éste método
                        case PreguntaEncuesta::getType('matriz'):

                            // Y-Axis
                            $fields = $question->choices()
                                                ->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                                ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))
                                                ->orderBy('codigo_opcion_encuesta','asc')
                                                ->get();

                            // X-Axis
                            $choices = $question->choices()
                                                ->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                                ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'))
                                                ->orderBy('codigo_opcion_encuesta','asc')
                                                ->get();

                            $answersMatriz = [];
                            foreach ($choices as $choice) {
                                foreach ($fields as $field) {
                                    //if( $data->has(sprintf("pregunta_%s_opcion_%s_campo_%s", $question->codigo_pregunta_encuesta, $choice->codigo_opcion_encuesta, $field->codigo_opcion_encuesta)) ) {
                                    //Log::info($data->answers_form_convocatory[$question->codigo_pregunta_encuesta][$choice->codigo_opcion_encuesta][$field->codigo_opcion_encuesta]);
                                        if(!empty($data->answers_form_convocatory[$question->codigo_pregunta_encuesta][$choice->codigo_opcion_encuesta][$field->codigo_opcion_encuesta])) {

                                        $answer = RespuestaEncuesta::where('codigo_usuario', $user->codigo_usuario)
                                                                        ->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                                                        ->where('codigo_opcion_encuesta', $choice->codigo_opcion_encuesta)
                                                                        ->where('cor_codigo_opcion_encuesta', $field->codigo_opcion_encuesta)
                                                                        ->where('codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta)
                                                                        ->first();

                                        if(!$answer instanceof RespuestaEncuesta) {
                                            $answer = new RespuestaEncuesta;
                                            $answer->codigo_usuario_encuesta = $userSurvey->codigo_usuario_encuesta;
                                            $answer->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
                                            $answer->codigo_usuario = $user->codigo_usuario;
                                            $answer->codigo_opcion_encuesta = $field->codigo_opcion_encuesta;
                                            //Log::info("fila: $answer->codigo_opcion_encuesta");
                                            $answer->cor_codigo_opcion_encuesta = $choice->codigo_opcion_encuesta;
                                            //Log::info("columna: $answer->cor_codigo_opcion_encuesta");
                                        }
                                        $answer->codigo_estado = Estado::getState('active');
                                        $answer->texto_respuesta_encuesta = $data->answers_form_convocatory[$question->codigo_pregunta_encuesta][$choice->codigo_opcion_encuesta][$field->codigo_opcion_encuesta];
                                        //Log::info($data->answers_form_convocatory[$question->codigo_pregunta_encuesta][$choice->codigo_opcion_encuesta][$field->codigo_opcion_encuesta]);
                                        //Log::info("answer->texto_respuesta_encuesta: $answer->texto_respuesta_encuesta");
                                        $answer->periodo_respuesta_encuesta = $question->periodo_pregunta_encuesta;
                                        $answer->fecha_respuesta_encuesta = date('Y-m-d');
                                        $answer->hora_respuesta_encuesta = date('H:i:s');
                                        $answer->save();

                                        $answersMatriz["{$choice->codigo_opcion_encuesta}_{$field->codigo_opcion_encuesta}"] = $answer->texto_respuesta_encuesta;
                                    }
                                }
                            }

                        break;
                    }
                }

                // custom actions after insert survey
                $survey->callback($user, $data, $userSurvey);

                if ($data->has_evaluation) {
				    self::evaluatorAssignment($data, $userSurvey);
                }


            } catch (\Exception $e){
                Log::error(sprintf('%s:%s', 'CargaEncuesta store', $e->getMessage()));
                throw new \Exception("Error Processing Request CargaEncuesta::store try 2");
            }
        }

	}

    private static function evaluatorAssignment($data, $user_survey)
    {

        if ($data->email_evaluator) {
            $user = self::getUserMail(['email' => $data->email_evaluator, 'id_institution' => $data->codigo_institucion]);

            if(!$user instanceof Usuario) {
                Log::critical("ERROR => No existe evaluador asociado a esta dirección de correo electrónico.");
                die;
            }
            elseif ($user->identificacion_usuario)
            {
                $user = self::getUsersEvaluators($user->identificacion_usuario, $data->codigo_institucion);
                if(!$user instanceof Usuario) {
                    Log::critical("ERROR => No existe evaluador asociado a ese numero de identificación.");
                    die;
                }
            }

            // validate phase
          /*   $record_phase = RegistroFaseUsuario::query();
            $record_phase->join('core.registro_convocatoria', 'registro_convocatoria.codigo_registro_convocatoria', '=', 'registro_fase_usuario.codigo_registro_convocatoria');
            $record_phase->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
            $record_phase->where('registro_fase_usuario.codigo_usuario', '=', $user_survey->codigo_usuario);
            $record_phase->where('fase.codigo_fase', '=', $data->id_phase);

            if(!$record_phase instanceof RegistroFaseUsuario) {
                Log::critical("ERROR FATAL.");
            	die;
            } */

             // Valid fase

            $id_user_record_phase = RegistroFaseUsuario::where('codigo_usuario', '=', $user_survey->codigo_usuario)->orderBy('codigo_registro_fase_usuario', 'desc')->first();
Log::info("id_user_record_phase: $id_user_record_phase->codigo_registro_fase_usuario");
die;


             $registroFase = RegistroFaseUsuario::join('core.registro_convocatoria', 'registro_convocatoria.codigo_registro_convocatoria', '=', 'registro_fase_usuario.codigo_registro_convocatoria')
             ->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase')->find($codigo_registro_fase_usuario);
         Log::info($registroFase);
         die;
         if(!$registroFase instanceof RegistroFaseUsuario) {
             return response()->json(['success' => false, 'errors' => trans('app.exception')]);
         }


        DB::beginTransaction();
        try {
                $assignmentJury = AsignacionJurado::where('codigo_usuario', '=', $user->codigo_usuario)
                    ->where('codigo_registro_fase_usuario', '=', $registroFase->codigo_registro_fase_usuario)
                    ->whereIn('codigo_estado', [Estado::getState('active'), Estado::getState('evaluated')])
                    ->first();

                if( ($assignmentJury instanceof AsignacionJurado) && in_array($assignmentJury->codigo_estado, [Estado::getState('active'), Estado::getState('evaluated')]) ) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'Este jurado ya se encuentra asignado.']);
                }

                if(!$assignmentJury instanceof AsignacionJurado)
                {
                    $assignmentJury = new AsignacionJurado;
                    $assignmentJury->codigo_usuario =  $user->codigo_usuario;
                    $assignmentJury->codigo_registro_fase_usuario = $registroFase->codigo_registro_fase_usuario;
                    $assignmentJury->asignacion_jurado_virtual = $request->tipo_evaluacion === "0" ? false : true;
                }

                if($request->has('codigo_especialidad') && !empty($request->codigo_especialidad)) {
                    $assignmentJury->codigo_especialidad = $request->codigo_especialidad;
                }
                if($request->has('lugar_evaluacion_jurado') && !empty($request->lugar_evaluacion_jurado)) {
                    $assignmentJury->lugar_evaluacion_jurado = $request->lugar_evaluacion_jurado;
                }
                if($request->has('fecha_evaluacion_jurado') && !empty($request->fecha_evaluacion_jurado)) {
                    $assignmentJury->fecha_evaluacion_jurado = $request->fecha_evaluacion_jurado;
                }

                $assignmentJury->codigo_estado = Estado::getState('active');
                $assignmentJury->fecha_asignacion_jurado = date('Y-m-d');
                $assignmentJury->hora_asignacion_jurado = date('H:i:s');
                $assignmentJury->hora_desarrollo_asignacion = $request->hora_evaluacion;
                $assignmentJury->save();

                // Prepare response
                $response = AsignacionJurado::buildAssignment(AsignacionJurado::getDataJury($assignmentJury));
                $response->success = true;
                $response->message = 'Asignación realizada con éxito.';
                switch ($registroFase->codigo_convocatoria) {
                    case Innpulsa::$program_aldea20:
                        switch ($registroFase->codigo_fase) {
                            case Innpulsa::$stage_challenge4_aldea_2020:
                                    $nameEvaluators = AsignacionJurado::select('usuario.correo_electronico', 'usuario.nombre_usuario', 'lugar_evaluacion_jurado', 'codigo_registro_fase_usuario')
                                    ->join('seguridad.usuario', 'usuario.codigo_usuario', '=', 'asignacion_jurado.codigo_usuario')
                                    ->where('asignacion_jurado.codigo_registro_fase_usuario', '=', $registroFase->codigo_registro_fase_usuario)
                                    ->where('asignacion_jurado.codigo_estado', '!=', Estado::getState('removed'))
                                    ->get();

                                    $finalCount = AsignacionJurado::where('codigo_registro_fase_usuario', '=', $registroFase->codigo_registro_fase_usuario)
                                    ->where('codigo_estado', '!=', Estado::getState('removed'))
                                    ->count();

                                    if($finalCount === $registroFase->numero_maximo_evaluadores) {
                                        $date = TuProyecto::dateFormat($assignmentJury->fecha_evaluacion_jurado, 'complete');
                                        $objectUrl = 'http://static.tuproyecto.com/documents/asignaciones/Guia+Evaluadores-ALDEA-Conversa+con+expertos.pdf';
                                        if ($request->tipo_evaluacion === "0") {
                                            $data = [];
                                            $data['_template'] = 'emails.program.innpulsa.moment__four__group_disscusion';
                                            $data['_subject'] = 'Conversatorio Reto 2';
                                            $data['_date'] = $date;
                                            $data['_hour'] = $request->hora_evaluacion;
                                            $data['_register'] = $registroFase->numero_registro_convocatoria;
                                            $data['_place'] = $assignmentJury->lugar_evaluacion_jurado;
                                            $data['_modality'] = 'Presencial';
                                            $data['_inst'] = session('institution')->codigo_institucion;
                                            $data['_meet'] = null;
                                            $data['_url_action'] = $objectUrl;

                                            foreach ($nameEvaluators as $evaluator) {
                                                $data['_to_name'] = ucwords(strtolower($evaluator->user_name));
                                                $data['_to'] = $evaluator->correo_electronico;

                                                SendEmail::notification($data);
                                            }
                                        } else {
                                            $hour = $request->hora_evaluacion;
                                            AsignacionJurado::buildConversatoryMeet($registroFase, $assignmentJury, $nameEvaluators, $hour, $date);
                                        }
                                    }
                            break;
                        }
                    break;
                }

                activity()
                  ->performedOn($assignmentJury)
                  ->withProperties([
                    'attributes' => [
                      'user' => $user->nombre_usuario,
                      'user_id' => $user->codigo_usuario,
                      'proyect' => $response->nombre_usuario_proyecto,
                    ]
                  ])
                  ->log('activitylog.assign.evaluator');

                  activity()
                  ->performedOn($assignmentJury)
                  ->causedBy($user)
                  ->withProperties([
                    'attributes' => [
                      'user' => $user->nombre_usuario,
                      'user_id' => $user->codigo_usuario,
                      'user_responsable' => Auth::user()->nombre_usuario,
                      'user_id_responsable' => Auth::user()->codigo_usuario,
                      'proyect' => $response->nombre_usuario_proyecto
                    ]
                  ])
                  ->log('activitylog.assign.received');


              // Commit Transaction
                DB::commit();
                return response()->json($response);

            }catch(\Exception $e){
                DB::rollback();
                Log::error($e->getMessage());
                return response()->json(['success' => false, 'errors' => trans('app.exception')]);
            }
        abort(404);
    }
}

    private static function getUserMail(array $filters = [])
	{
		$query = Usuario::query();
		$query->join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=','usuario.codigo_usuario');
		$query->join('core.persona','usuario.codigo_usuario','=','persona.codigo_usuario');
		$query->where('correo_electronico', '=', $filters['email']);
        $query->where('usuario_institucion.codigo_institucion', '=', (int) $filters['id_institution']);
        $query->first();
		return $query->first();
	}

    private static function getUsersEvaluators($user_identification, $id_institution)
    {
        $query = Usuario::query();
        $query->join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->join('seguridad.rol_usuario', 'rol_usuario.user_id', '=', 'usuario.codigo_usuario');
        $query->where('rol_usuario.role_id', '=', Rol::getRoleId('evaluator'));
        $query->where('usuario_institucion.codigo_institucion', '=', $id_institution);
        $query->where('usuario.identificacion_usuario', '=', $user_identification);
        $query->whereNotNull('identificacion_usuario');
        return $query->first();
    }
}
