<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;

use DB, Log, Response, Auth;
use App\Models\Aprende\Mentoria,
    App\Models\Aprende\TareaMentoria,
    App\Models\Aprende\TagSesionMentoria,
    App\Models\Core\Estado,
    App\Models\Core\SesionMasiva;

class MentoriaSesionesController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
        // $this->middleware('subscription', ['only' => ['store', 'create']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {dd('store');
        $data = $request->all();

        $sesion_masiva = SesionMasiva::query();
        $sesion_masiva->join('aprende.mentoria', 'sesiones_masivas.codigo_sesion_masiva', '=', 'mentoria.codigo_sesion_masiva');
        $sesion_masiva->where('sesiones_masivas.codigo_mentoria_masiva', $data['codigo_mentoria_masiva']);
        $sesion_masiva->where('sesiones_masivas.codigo_sesion_masiva', $data['codigo_sesion_masiva']);
        $sesion_masiva = $sesion_masiva->get();

            try {
                    DB::beginTransaction();
                    foreach ($sesion_masiva as $key => $sesion) {
                        $mentoria = Mentoria::find($sesion->codigo_mentoria);
                        if (!$mentoria instanceof Mentoria) {
                            $errormsg = "No se encuentra la Mentoria" . $sesion->codigo_mentoria;
                            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $errormsg));
                            return Response::json(array('success' => false, 'errors' => $errormsg));
                        }

                        $duration = implode(",", [$data['mentoring-duration-hour-value'], $data['mentoring-duration-minutes-value']]);

                        $mentoria->descripcion_mentoria = $data['mentoring_description'];
                        $mentoria->objetivo_mentor = $data['mentoring-objetive-general'];
                        $mentoria->duration_mentoring = $duration;
                        $mentoria->fase = $data['mentoring-phase'];
                        $mentoria->diagnostico = $data['mentoring-diagnosis'];
                        $mentoria->recomendacion = $data['mentoring-recommends'];
                        $mentoria->seguimiento = $data['mentoring-tracing'];
                        // $mentoria->asignacion_voucher = $data['mentoring-tracing'];
                        $mentoria->save();

                        //add TareaMentoria
                        if (!empty($data['mentoring-task-session'])) {
                            $taskMentoring = new TareaMentoria;
                            $taskMentoring->codigo_mentoria = $mentoria->codigo_mentoria;
                            $taskMentoring->descripcion_tarea_mentoria = $data['mentoring-task-session'];
                            $taskMentoring->codigo_estado = Estado::getState('active');
                            $taskMentoring->save();
                        }

                        //Tags Mentoring
                        if (!empty($data['mentoring-tags-title']) && !empty($data['mentoring-tags-value'])) {
                            $tagsMentoring = new TagSesionMentoria;
                            $tagsMentoring->codigo_mentoria = $mentoria->codigo_mentoria;
                            $tagsMentoring->nombre_tag_sesion_mentoria = $data['mentoring-tags-title'];
                            $tagsMentoring->valor_tag_sesion_mentoria = $data['mentoring-tags-value'];
                            $tagsMentoring->codigo_estado = Estado::getState('active');
                            $tagsMentoring->save();
                        }

                    }

                    DB::commit();
                    return Response::json([
                                            'success' => true,
                                            'message' => 'Datos cargados correctamente.'
                                        ]);
            } catch (\Exception $e) {
                DB::rollback();
                Log::error(sprintf('%s:%s', 'MentoriaSesionesController@descriptionMentoring', $e->getMessage()));
                return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
            }
    }

    /**
     * guarda descripcion de mentoria/intervencion
     * @param  \Illuminate\Http\Request  $request
     *
     */
    public function descriptionMentoring(Request $request) {dd('DESCRIPCION');
        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);

        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

            Mentoria::where('codigo_mentoria', $codigo_mentoria)
                ->update([ 'descripcion_mentoria' => $request->description]);

            DB::commit();
            return Response::json(['success' => true, 'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]), 'message' => 'Descripcion agregada correctamente']);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@descriptionMentoring', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
        }
    }

    public function generalObjetive(Request $request) {dd('generalObjetive');
        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);

        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

			Mentoria::where('codigo_mentoria', $codigo_mentoria)
			->update([ 'objetivo_mentor' => $request->objetive]);


            // foreach ($mentorias as $mentoria) {
            //     Mentoria::where('codigo_asesoria', $mentoria->codigo_asesoria)
            //         ->update(['objetivo_mentor' => trim($request->objetive)]);
            // }

            DB::commit();
            return Response::json(['success' => true, 'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]), 'message' => 'Observaciones agregadas correctamente']);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
        }
    }

    /**
     * guarda Acuerdos/Plan de acción
     * @param  \Illuminate\Http\Request  $request
     */
    public function TareaMentoria(Request $request) {
        dd('acuerdos');
    }

    /**
     * guarda la fase de la mentoria
     * función solicitada por Rutan para el campo fase del proceso
     * @param $request
     * @return Response
     */
    public function phaseMentoring(Request $request) {dd('phaseMentoring');
        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);

        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@phaseMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@phaseMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

            Mentoria::where('codigo_mentoria', $codigo_mentoria)
                ->update([ 'fase' => $request->phase]);

            //si la fase no es "diagnostico", seteamos campo en DB a ''
            if ($request->phase !== 'diagnóstico') {
                Mentoria::where('codigo_mentoria', $codigo_mentoria)
                            ->update([ 'diagnostico' => '']);
            }

            DB::commit();
            return Response::json([
                    'success' => true,
                    'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]),
                    'message' => 'Fase agregada correctamente'
                ]);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@phaseMentoring', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
        }
    }

    /**
     * guarda Informacon emprendimiento
     * @param  \Illuminate\Http\Request  $request
     */
    public function TagSesionMentoria(Request $request){
        dd('TagSesionMentoria');
    }
    
    /**
     * guarda pregunta : ¿Se recomienda para la siguiente etapa?, campo de rutan
     * @param Request $request
     * @return Response
     */
    public function recommendsMentoring(Request $request) {dd('recommendsMentoring');
        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);

        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@recommendsMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@recommendsMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

            Mentoria::where('codigo_mentoria', $codigo_mentoria)
                ->update([ 'recomendacion' => $request->recommends]);

            DB::commit();
            return Response::json([
                    'success' => true,
                    'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]),
                    'message' => 'Recomendación agregada correctamente'
                ]);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@recommendsMentoring', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
        }
    }

    /**
     * guarda pregunta : Seguimento, campo de rutan
     * @param Request $request
     * @return Response
     */
    public function tracingMentoring(Request $request) {dd('tracingMentoring');
        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);

        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@tracingMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@tracingMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

            Mentoria::where('codigo_mentoria', $codigo_mentoria)
                ->update([ 'seguimiento' => $request->tracing]);

            DB::commit();
            return Response::json([
                    'success' => true,
                    'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]),
                    'message' => 'Seguimiento agregado correctamente'
                ]);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@tracingMentoring', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' => 'No se pudo agregar Seguimiento'));
        }
    }

    /**
     * guarda pregunta : Diagóstico, campo de rutan
     * @param Request $request
     * @return Response
     */
    public function diagnosisMentoring(Request $request) {dd('diagnosisMentoring');
        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);
        
        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@diagnosisMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@diagnosisMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

            Mentoria::where('codigo_mentoria', $codigo_mentoria)
                ->update([ 'diagnostico' => $request->diagnosis]);

            DB::commit();
            return Response::json([
                    'success' => true,
                    'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]),
                    'message' => 'Diagnóstico agregado correctamente'
                ]);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@diagnosisMentoring', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' => 'No se pudo agregar Diagnóstico'));
        }
    }

    /**
     * guarda duracion de la sesion
     * @param  \Illuminate\Http\Request  $request
     */
    public function durationMentoring(Request $request) {dd('duration');

        $messages = [
            'required'    => 'El campo :attribute es requerido.',
            'hour.min'    => 'El valor mínimo de la Hora es 0',
            'hour.max'    => 'El valor máximo de la Hora es 99',
            'minutes.min' => 'El valor mínimo de los Minutos es 0',
            'minutes.max' => 'El valor máximo de los Minutos es 59',
        ];

        $rules = [
            'mentoria' => 'required',
            'hour'     => 'required|integer|min:0|max:99',
            'minutes'  => 'required|integer|min:0|max:59',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);
        $errors = $validator->errors();
        $error = '';
        foreach ($errors->all() as $message) {
            $error .= $message . '<br>';
        }
        
        if ($validator->fails()) {
            return Response::json([
                    'success' => false,
                    'errors' => $error
                ]);
        }

        $duration = [];
        array_push($duration, $request->hour, $request->minutes);
        $duration = implode(",", $duration);

        list($codigo_mentoria) = TuProyecto::decryptSrcParams($request->mentoria);

        if(!$codigo_mentoria || !is_numeric($codigo_mentoria)) {
            $errormsg = "El codigo de mentoria es inválido" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@durationMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        $mentorias = Mentoria::where('codigo_mentoria', $codigo_mentoria)->get();
        if (!count($mentorias)) {
            $errormsg = "No se encuentra la Mentoria" . $codigo_mentoria;
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@durationMentoring', $errormsg));
            return Response::json(array('success' => false, 'errors' => $errormsg));
        }

        try {
            DB::beginTransaction();

            Mentoria::where('codigo_mentoria', $codigo_mentoria)
                ->update([
                    'duration_mentoring' => $duration
                ]);

            DB::commit();
            return Response::json([
                'success' => true,
                'codigo_mentoria' => TuProyecto::encryptSrcParams([$codigo_mentoria]),
                'message' => 'Duración de la sesión agregada correctamente'
            ]);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@durationMentoring', $e->getMessage()));
            return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
        }
    }
}
