<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use Excel;
use Custom\Innpulsa;
use TuProyecto;
use DB, Lang, App, Log, SendEmail, Response, Input;

use App\Models\Core\Convocatoria, App\Models\Core\OrientacionConvocatoria, App\Models\Core\RespuestaEncuesta, App\Models\Core\SectorInteres, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\Fase, App\Models\Core\Encuesta, App\Models\Core\PreguntaEncuesta, App\Models\Core\OpcionPreguntaEncuesta, App\Models\Core\Ciudad, App\Models\Core\NivelEducacion;
use App\Models\Seguridad\Usuario;
use App\Models\Param\Institucion;


class ConvocatoriaReporteController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->has('program'))
        {
            $program = Convocatoria::find($request->program);
            // Recuperar Usuarios
            $query = RegistroFaseUsuario::query();
            $query->select('registro_fase_usuario.codigo_usuario', 'fecha_registro_fase_usuario', 'hora_registro_fase_usuario', 'registro_fase_usuario.codigo_fase', 'convocatoria.codigo_convocatoria','codigo_orientacion_convocatoria', 'entity.nombre_usuario as nombre_proyecto', 'entity.identificacion_usuario as nit', 'nombre_clase_emprendimiento', 'numero_registro_convocatoria',

            // Person data
            DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
            DB::raw("person.correo_electronico as correo_electronico"),

            DB::raw('
                    COALESCE((SELECT puntaje_total_encuesta FROM core.usuario_encuesta
                            WHERE usuario_encuesta.codigo_encuesta = 49 AND usuario_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario), 0) AS total_reto1
                '),
            DB::raw('
                    COALESCE((SELECT puntaje_total_eval_emprendi  FROM core.resultado_evaluacion_emprendimiento
                     WHERE resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND resultado_evaluacion_emprendimiento.codigo_estado = 8
                        AND resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario), 0)AS total_reto1_2
                ')
            );

            $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');

            // User Program
            $query->join('seguridad.usuario as entity', 'registro_fase_usuario.codigo_usuario', '=', 'entity.codigo_usuario');
            $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');

            $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
            $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');

            $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');

            $query->join('core.convocatoria_institucion', function($join) {
                $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                    ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                    ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
            });

            $query->join('core.clase_emprendimiento_insti', 'entidad.codigo_clase_empre_insti', '=', 'clase_emprendimiento_insti.codigo_clase_empre_insti');
            $query->join('core.clase_emprendimiento', 'clase_emprendimiento_insti.codigo_clase_emprendimiento', '=', 'clase_emprendimiento.codigo_clase_emprendimiento');
            $query->join('core.registro_convocatoria', 'registro_fase_usuario.codigo_registro_convocatoria', '=', 'registro_convocatoria.codigo_registro_convocatoria');

            $query-> where('convocatoria.codigo_convocatoria', $program->codigo_convocatoria);

            if($request->has('email')){
                $query->whereRaw("trim(lower(person.correo_electronico)) = trim(lower('{$request->email}'))");
            }

            if($request->has('fecha_inicio')){
                $query->whereBetween('fecha_registro_fase_usuario',[$request->fecha_inicio, $request->fecha_fin]);
            }

            if($request->has('visualizacion')){
                $query->where('registro_fase_usuario.visualizacion_usuario', '=', $request->visualizacion);
            }

            if($request->has('phase') && $request->phase != Fase::getIdPhase('general')) {
                $query->where('registro_fase_usuario.codigo_fase', '=', $request->phase);
            }

            if($request->has('emprendimiento')) {
                $query->whereRaw("entity.nombre_usuario ilike '%".Input::get('emprendimiento')."%'");
            }

            if($request->has('number_register') ){
                $query->where('registro_convocatoria.numero_registro_convocatoria', '=', Input::get('number_register'));
            }

            if(Input::has('sortby') && Input::has('scoring') )
            {
                $sortby = Input::get('sortby');
                $scoring = Input::get('scoring');
                $query->whereRaw("
                    (CASE fase.codigo_fase
                        WHEN 134
                            THEN (
                                COALESCE((SELECT puntaje_total_encuesta FROM core.usuario_encuesta
                                WHERE usuario_encuesta.codigo_encuesta = 49 AND usuario_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario), 0)
                            )
                        ELSE (
                            COALESCE((SELECT puntaje_total_eval_emprendi FROM core.resultado_evaluacion_emprendimiento
                                WHERE resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND resultado_evaluacion_emprendimiento.codigo_estado = 8
                                AND resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario), 0)
                            )
                    END)$sortby $scoring");
            }

            if(Input::has('sortby_2') && Input::has('scoring_2') )
            {
                $sortby_2 = Input::get('sortby_2');
                $scoring_2 = Input::get('scoring_2');
                $query->whereRaw("
                    (CASE fase.codigo_fase
                        WHEN 134
                            THEN (
                                COALESCE((SELECT puntaje_total_encuesta FROM core.usuario_encuesta
                                WHERE usuario_encuesta.codigo_encuesta = 49 AND usuario_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario), 0)
                            )
                        ELSE (
                            COALESCE((SELECT puntaje_total_eval_emprendi FROM core.resultado_evaluacion_emprendimiento
                                WHERE resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND resultado_evaluacion_emprendimiento.codigo_estado = 8
                                AND resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario), 0)
                            )
                    END)$sortby_2 $scoring_2");
            }

            $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
            $query-> where('convocatoria.codigo_estado', Estado::getState('active'));
            $query->orderBy('numero_registro_convocatoria','asc');
            //$usuarios = $query->limit(5)->get();
            $usuarios = $query->get();

            // Preparar preguntas
            $survey = Encuesta::find($program->codigo_encuesta);
            $query = PreguntaEncuesta::query();
            $query = $survey->questions();
            $query->select('pregunta_encuesta.*', 'pregunta.cor_codigo_pregunta_encuesta as pregunta_padre', 'pregunta.codigo_opcion_encuesta');
            $query->leftJoin('core.subpregunta_encuesta as pregunta', 'pregunta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta.codigo_pregunta_encuesta');
            $query->leftJoin('core.grupo_pregunta_encuesta', 'pregunta_encuesta.codigo_grupo_pregunta_encuesta', '=', 'grupo_pregunta_encuesta.codigo_grupo_pregunta_encuesta');
            $query->where('pregunta_encuesta.codigo_estado', Estado::getState('active'));
            $query->where('pregunta_encuesta.visibilidad_pregunta_encuesta', TRUE);
            $query->orderBy('grupo_pregunta_encuesta.pagina_grupo_pregunta', 'asc');
            $query->orderBy('pregunta_encuesta.numero_pregunta_encuesta', 'asc');
            $query->orderBy('pregunta_encuesta.codigo_pregunta_encuesta', 'asc');
            $arQuestions = $query->get();

            // Prepare header
            $matriz = [];
            $header = [];
            $header[] = 'Aplicación';
            $header[] = 'Email';
            $header[] = 'Usuario';
            $header[] = 'Proyecto / Empresa';
            $header[] = 'Tipo';
            $header[] = 'Nit';
            $header[] = 'Fecha registro';

            foreach ($arQuestions as $question) {
                if(!in_array($question->tipo_campo_pregunta, [6, 7])) {

                    switch ($question->tipo_pregunta_encuesta) {

                        case PreguntaEncuesta::getType('open'):
                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                            // Tipo ciudad
                            if($question->tipo_campo_pregunta == 5){
                                $header[] = 'Departamento';
                            }
                        break;

                        case PreguntaEncuesta::getType('single'):
                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                            if($question->puntaje_pregunta_encuesta) {
                                $header[] = 'Puntaje';
                            }

                        break;

                        case PreguntaEncuesta::getType('matriz'):

                            // Choices closed questions
                            $matriz["{$question->codigo_pregunta_encuesta}_x"] = OpcionPreguntaEncuesta::select('opcion_encuesta.*')
                                ->join('core.pregunta_encuesta', 'opcion_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta')
                                ->join('core.encuesta', 'pregunta_encuesta.codigo_encuesta', '=', 'encuesta.codigo_encuesta')
                                ->where('encuesta.codigo_encuesta', $survey->codigo_encuesta)
                                ->where('pregunta_encuesta.codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'))
                                ->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                ->orderBy('orden_opcion_encuesta', 'asc')
                                ->orderBy('codigo_opcion_encuesta', 'asc')
                                ->get();

                            $matriz["{$question->codigo_pregunta_encuesta}_y"] = OpcionPreguntaEncuesta::select('opcion_encuesta.*')
                                ->join('core.pregunta_encuesta', 'opcion_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta')
                                ->join('core.encuesta', 'pregunta_encuesta.codigo_encuesta', '=', 'encuesta.codigo_encuesta')
                                ->where('encuesta.codigo_encuesta', $survey->codigo_encuesta)
                                ->where('pregunta_encuesta.codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))
                                ->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                ->orderBy('orden_opcion_encuesta', 'asc')
                                ->orderBy('codigo_opcion_encuesta', 'asc')
                                ->get();

                            if($matriz["{$question->codigo_pregunta_encuesta}_x"]->count() > 0) {
                                foreach ($matriz["{$question->codigo_pregunta_encuesta}_x"] as $choice) {
                                   foreach ($matriz["{$question->codigo_pregunta_encuesta}_y"] as $choicey) {
                                        $header[] = strip_tags("{$question->texto_pregunta_encuesta} {$choice->texto_opcion_encuesta} {$choicey->texto_opcion_encuesta}");
                                    }
                                }
                            }
                        break;

                        default:
                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                        break;
                    }
                }
            }

            $header[] ="Puntaje primer reto";
            $header[] ="Puntaje reto 1.2";

            // Preparar Respuestas
            $query = RespuestaEncuesta::query();
            $query->select('texto_opcion_encuesta','puntaje_opcion_encuesta','pregunta_encuesta.codigo_pregunta_encuesta', 'respuesta_encuesta.texto_respuesta_encuesta', 'respuesta_encuesta.codigo_opcion_encuesta', 'respuesta_encuesta.cor_codigo_opcion_encuesta', 'respuesta_encuesta.codigo_usuario', 'tipo_pregunta_encuesta');
            $query->join('core.pregunta_encuesta', 'respuesta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
            $query->leftjoin('core.opcion_encuesta','respuesta_encuesta.codigo_opcion_encuesta','=','opcion_encuesta.codigo_opcion_encuesta');
            $query->where('pregunta_encuesta.codigo_encuesta', $survey->codigo_encuesta);
            $query->whereIn('respuesta_encuesta.codigo_usuario', $usuarios->pluck('codigo_usuario')->all());
            $query->where('respuesta_encuesta.codigo_estado', Estado::getState('active'));
            $allAnswers = $query->get();

            $answers = [];
            foreach ($allAnswers as $answer) {
                switch ($answer->tipo_pregunta_encuesta) {
                    case PreguntaEncuesta::getType('open'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"] = $answer;
                    break;

                    case PreguntaEncuesta::getType('single'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"] = $answer;
                    break;

                    case PreguntaEncuesta::getType('multiple'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"][$answer->codigo_opcion_encuesta] = $answer;
                    break;

                    case PreguntaEncuesta::getType('upload'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"] = $answer;
                    break;

                    case PreguntaEncuesta::getType('matriz'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}_x{$answer->cor_codigo_opcion_encuesta}_y{$answer->codigo_opcion_encuesta}"] = $answer;
                    break;
                }
            }

            $cities = [];
            $citys = Ciudad::select('ciudad.*')->where('ciudad.codigo_estado', Estado::getState('active'))->get();
            foreach ($citys as $city) {
                 $cities["{$city->codigo_ciudad}"] = $city;
            }
            // Preparar sectores
            $sectors = SectorInteres::lists('nombre_sector_interes', 'codigo_sector_interes')->toArray();

            // Preparar Nivel de educación
            $levels = NivelEducacion::lists('nombre_nivel_educacion', 'codigo_nivel_educacion')->toArray();

            $item = 1;
            $data = collect([]);
            foreach ($usuarios as $usuario)
            {
                unset($record);
                $record[] = $usuario->numero_registro_convocatoria;
                $record[] = $usuario->correo_electronico;
                $record[] = $usuario->nombre_usuario;
                $record[] = $usuario->nombre_proyecto;
                $record[] = $usuario->nombre_clase_emprendimiento;
                $record[] = $usuario->nit;
                $record[] = $usuario->fecha_registro_fase_usuario.' '.$usuario->hora_registro_fase_usuario;

                // Questions Survey
                foreach ($arQuestions as $question)
                {
                    if(!in_array($question->tipo_campo_pregunta, [6, 7]))
                    {
                        switch ($question->tipo_pregunta_encuesta)
                        {
                            case PreguntaEncuesta::getType('open'):

                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answer = isset($answers[$key]) ? $answers[$key] : '';
                                if($answer instanceof RespuestaEncuesta){
                                    $respuesta = $answer->texto_respuesta_encuesta;
                                }
                                // Tipo ciudad
                                if($question->tipo_campo_pregunta == 5){
                                    $key = "{$answer->texto_respuesta_encuesta}";
                                    $city = isset($cities[$key]) ? $cities[$key] : '';
                                    if($city instanceof Ciudad){
                                        $respuesta = $city->distrito_ciudad;
                                        $record[] = $city->nombre_ciudad;
                                    }
                                }
                                // Tipo Sector interes
                                if($question->tipo_campo_pregunta == 16){
                                    $respuesta = isset($sectors[$answer->texto_respuesta_encuesta]) ? $sectors[$answer->texto_respuesta_encuesta] : '';
                                }
                                // Tipo nivel educación
                                if($question->tipo_campo_pregunta == 17){
                                    $respuesta = isset($levels[$answer->texto_respuesta_encuesta]) ? $levels[$answer->texto_respuesta_encuesta] : '';
                                }
                                $record[] = $respuesta;
                            break;

                            case PreguntaEncuesta::getType('single'):

                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answer = isset($answers[$key]) ? $answers[$key] : '';
                                if($answer instanceof RespuestaEncuesta){
                                    $respuesta = $answer->texto_opcion_encuesta;
                                }
                                $record[] = $respuesta;
                                if($question->puntaje_pregunta_encuesta) {
                                    $puntajeOpcion = "";
                                    if($answer instanceof RespuestaEncuesta) {
                                        $puntajeOpcion = $answer->puntaje_opcion_encuesta;
                                    }
                                    $record[] = $puntajeOpcion;
                                }

                            break;

                            case PreguntaEncuesta::getType('multiple'):
                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answerop = isset($answers[$key]) ? $answers[$key] : [];
                                foreach ($answerop as $option) {
                                    if($option instanceof RespuestaEncuesta){
                                        $respuesta.= "{$option->texto_opcion_encuesta} ";
                                    }
                                }
                                $record[] = $respuesta;
                            break;

                            case PreguntaEncuesta::getType('upload'):
                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answer = isset($answers[$key]) ? $answers[$key] : '';
                                if($answer instanceof RespuestaEncuesta){
                                    $respuesta = $answer->texto_respuesta_encuesta;
                                }
                                $record[] = $respuesta;
                            break;

                            case PreguntaEncuesta::getType('matriz'):

                                if($matriz["{$question->codigo_pregunta_encuesta}_x"]->count() > 0) {
                                    foreach ($matriz["{$question->codigo_pregunta_encuesta}_x"] as $choice) {
                                       foreach ($matriz["{$question->codigo_pregunta_encuesta}_y"] as $choicey) {
                                            $respuesta = '';
                                            $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}_x{$choice->codigo_opcion_encuesta}_y{$choicey->codigo_opcion_encuesta}";
                                            $answer = isset($answers[$key]) ? $answers[$key] : '';
                                            if($answer instanceof RespuestaEncuesta){
                                                $respuesta = $answer->texto_respuesta_encuesta;
                                            }
                                            $record[] = $respuesta;
                                        }
                                    }
                                }
                            break;
                        }
                    }
                }

                $record[] = $usuario->total_reto1;
                $record[] = $usuario->total_reto1_2;
                $data[] = $record;

                $item++;
            }

            Excel::create("Emprendimientos", function($excel) use($header, $data)
            {
                $excel->sheet('Emprendimientos', function($sheet) use($header, $data)
                {
                    // Titles
                    $sheet->appendRow($header);
                    // Auto Filters
                    $sheet->setAutoFilter($range = false);
                    // Data
                    $sheet->rows($data);
                });
            })->export('xlsx');
        }
        abort(500);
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
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function reporteInnova(Request $request)
    {
        if($request->has('program'))
        {
            $program = Convocatoria::find($request->program);
            // Recuperar Usuarios
            $query = RegistroFaseUsuario::query();
            $query->select('registro_fase_usuario.codigo_usuario', 'fecha_registro_fase_usuario', 'hora_registro_fase_usuario', 'registro_fase_usuario.codigo_fase', 'convocatoria.codigo_convocatoria','codigo_orientacion_convocatoria',
            // Person data
            DB::raw("(CASE usuario.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE usuario.nombre_usuario END) as nombre_usuario"),
            DB::raw("usuario.correo_electronico")
            );

            $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');

            // User Program
            $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
            $query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

            $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');

            $query->join('core.convocatoria_institucion', function($join) {
                $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                    ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                    ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
            });

            $query-> where('convocatoria.codigo_convocatoria', $program->codigo_convocatoria);

            if($request->has('email')){
                $query->whereRaw("trim(lower(usuario.correo_electronico)) = trim(lower('{$request->email}'))");
            }

            if($request->has('fecha_inicio')){
                $query->whereBetween('fecha_registro_fase_usuario',[$request->fecha_inicio, $request->fecha_fin]);
            }

            if($request->has('visualizacion')){
                $query->where('registro_fase_usuario.visualizacion_usuario', '=', $request->visualizacion);
            }

            if($request->has('phase') && $request->phase != Fase::getIdPhase('general')) {
                $query->where('registro_fase_usuario.codigo_fase', '=', $request->phase);
            }

            if($request->has('emprendimiento')) {
                $query->whereRaw("usuario.nombre_usuario ilike '%".Input::get('emprendimiento')."%'");
            }

            $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
            $query-> where('convocatoria.codigo_estado', Estado::getState('active'));
            $query->orderBy('registro_fase_usuario.fecha_registro_fase_usuario','desc');
            $query->orderBy('registro_fase_usuario.hora_registro_fase_usuario','desc');
            // $usuarios = $query->limit(5)->get();
            $usuarios = $query->get();

            // Preparar preguntas
            $survey = Encuesta::find($program->codigo_encuesta);
            $query = PreguntaEncuesta::query();
            $query = $survey->questions();
            $query->select('pregunta_encuesta.*', 'pregunta.cor_codigo_pregunta_encuesta as pregunta_padre', 'pregunta.codigo_opcion_encuesta');
            $query->leftJoin('core.subpregunta_encuesta as pregunta', 'pregunta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta.codigo_pregunta_encuesta');
            $query->leftJoin('core.grupo_pregunta_encuesta', 'pregunta_encuesta.codigo_grupo_pregunta_encuesta', '=', 'grupo_pregunta_encuesta.codigo_grupo_pregunta_encuesta');
            $query->where('pregunta_encuesta.codigo_estado', Estado::getState('active'));
            $query->where('pregunta_encuesta.visibilidad_pregunta_encuesta', TRUE);
            $query->orderBy('grupo_pregunta_encuesta.pagina_grupo_pregunta', 'asc');
            $query->orderBy('pregunta_encuesta.numero_pregunta_encuesta', 'asc');
            $query->orderBy('pregunta_encuesta.codigo_pregunta_encuesta', 'asc');
            $arQuestions = $query->get();

            // Prepare header
            $matriz = [];
            $header = [];
            $header[] = 'Número';
            $header[] = 'Email';
            $header[] = 'Usuario';
            $header[] = 'Fecha registro';

            foreach ($arQuestions as $question) {
                if(!in_array($question->tipo_campo_pregunta, [6, 7])) {

                    switch ($question->tipo_pregunta_encuesta) {

                        case PreguntaEncuesta::getType('open'):
                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                            // Tipo ciudad
                            if($question->tipo_campo_pregunta == 5){
                                $header[] = 'Departamento';
                            }
                        break;

                        case PreguntaEncuesta::getType('single'):
                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                            if($question->puntaje_pregunta_encuesta) {
                                $header[] = 'Puntaje';
                            }

                        break;

                        case PreguntaEncuesta::getType('matriz'):

                            // Choices closed questions
                            $matriz["{$question->codigo_pregunta_encuesta}_x"] = OpcionPreguntaEncuesta::select('opcion_encuesta.*')
                                ->join('core.pregunta_encuesta', 'opcion_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta')
                                ->join('core.encuesta', 'pregunta_encuesta.codigo_encuesta', '=', 'encuesta.codigo_encuesta')
                                ->where('encuesta.codigo_encuesta', $survey->codigo_encuesta)
                                ->where('pregunta_encuesta.codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'))
                                ->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                ->orderBy('orden_opcion_encuesta', 'asc')
                                ->orderBy('codigo_opcion_encuesta', 'asc')
                                ->get();

                            $matriz["{$question->codigo_pregunta_encuesta}_y"] = OpcionPreguntaEncuesta::select('opcion_encuesta.*')
                                ->join('core.pregunta_encuesta', 'opcion_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta')
                                ->join('core.encuesta', 'pregunta_encuesta.codigo_encuesta', '=', 'encuesta.codigo_encuesta')
                                ->where('encuesta.codigo_encuesta', $survey->codigo_encuesta)
                                ->where('pregunta_encuesta.codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)
                                ->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'))
                                ->where('opcion_encuesta.codigo_estado', Estado::getState('active'))
                                ->orderBy('orden_opcion_encuesta', 'asc')
                                ->orderBy('codigo_opcion_encuesta', 'asc')
                                ->get();

                            if($matriz["{$question->codigo_pregunta_encuesta}_x"]->count() > 0) {
                                foreach ($matriz["{$question->codigo_pregunta_encuesta}_x"] as $choice) {
                                   foreach ($matriz["{$question->codigo_pregunta_encuesta}_y"] as $choicey) {
                                        $header[] = strip_tags("{$question->texto_pregunta_encuesta} {$choice->texto_opcion_encuesta} {$choicey->texto_opcion_encuesta}");
                                    }
                                }
                            }
                        break;

                        default:
                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                        break;
                    }
                }
            }
            // Preparar respuestas
            // $header[] ="Puntaje total";

            // Preparar Respuestas
            $query = RespuestaEncuesta::query();
            $query->select('texto_opcion_encuesta','puntaje_opcion_encuesta','pregunta_encuesta.codigo_pregunta_encuesta', 'respuesta_encuesta.texto_respuesta_encuesta', 'respuesta_encuesta.codigo_opcion_encuesta', 'respuesta_encuesta.cor_codigo_opcion_encuesta', 'respuesta_encuesta.codigo_usuario', 'tipo_pregunta_encuesta');
            $query->join('core.pregunta_encuesta', 'respuesta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
            $query->leftjoin('core.opcion_encuesta','respuesta_encuesta.codigo_opcion_encuesta','=','opcion_encuesta.codigo_opcion_encuesta');
            $query->where('pregunta_encuesta.codigo_encuesta', $survey->codigo_encuesta);
            $query->whereIn('respuesta_encuesta.codigo_usuario', $usuarios->pluck('codigo_usuario')->all());
            $query->where('respuesta_encuesta.codigo_estado', Estado::getState('active'));
            $allAnswers = $query->get();

            $answers = [];
            foreach ($allAnswers as $answer) {
                switch ($answer->tipo_pregunta_encuesta) {
                    case PreguntaEncuesta::getType('open'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"] = $answer;
                    break;

                    case PreguntaEncuesta::getType('single'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"] = $answer;
                    break;

                    case PreguntaEncuesta::getType('multiple'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"][$answer->codigo_opcion_encuesta] = $answer;
                    break;

                    case PreguntaEncuesta::getType('upload'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}"] = $answer;
                    break;

                    case PreguntaEncuesta::getType('matriz'):
                        $answers["{$answer->codigo_usuario}_{$answer->codigo_pregunta_encuesta}_x{$answer->cor_codigo_opcion_encuesta}_y{$answer->codigo_opcion_encuesta}"] = $answer;
                    break;
                }
            }

            $cities = [];
            $citys = Ciudad::select('ciudad.*')->where('ciudad.codigo_estado', Estado::getState('active'))->get();
            foreach ($citys as $city) {
                 $cities["{$city->codigo_ciudad}"] = $city;
            }
            // Preparar sectores
            $sectors = SectorInteres::lists('nombre_sector_interes', 'codigo_sector_interes')->toArray();

            // Preparar Nivel de educación
            $levels = NivelEducacion::lists('nombre_nivel_educacion', 'codigo_nivel_educacion')->toArray();


            $item = 1;
            $data = collect([]);
            foreach ($usuarios as $usuario)
            {
                unset($record);
                $record[] = $item;
                $record[] = $usuario->correo_electronico;
                $record[] = $usuario->nombre_usuario;
                $record[] = $usuario->fecha_registro_fase_usuario.' '.$usuario->hora_registro_fase_usuario;

                // Questions Survey
                foreach ($arQuestions as $question)
                {
                    if(!in_array($question->tipo_campo_pregunta, [6, 7]))
                    {
                        switch ($question->tipo_pregunta_encuesta)
                        {
                            case PreguntaEncuesta::getType('open'):

                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answer = isset($answers[$key]) ? $answers[$key] : '';
                                if($answer instanceof RespuestaEncuesta){
                                    $respuesta = $answer->texto_respuesta_encuesta;
                                }
                                // Tipo ciudad
                                if($question->tipo_campo_pregunta == 5){
                                    $key = "{$answer->texto_respuesta_encuesta}";
                                    $city = isset($cities[$key]) ? $cities[$key] : '';
                                    if($city instanceof Ciudad){
                                        $respuesta = $city->distrito_ciudad;
                                        $record[] = $city->nombre_ciudad;
                                    }
                                }
                                // Tipo Sector interes
                                if($question->tipo_campo_pregunta == 16){
                                    $respuesta = isset($sectors[$answer->texto_respuesta_encuesta]) ? $sectors[$answer->texto_respuesta_encuesta] : '';
                                }
                                // Tipo nivel educación
                                if($question->tipo_campo_pregunta == 17){
                                    $respuesta = isset($levels[$answer->texto_respuesta_encuesta]) ? $levels[$answer->texto_respuesta_encuesta] : '';
                                }
                                $record[] = $respuesta;
                            break;

                            case PreguntaEncuesta::getType('single'):

                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answer = isset($answers[$key]) ? $answers[$key] : '';
                                if($answer instanceof RespuestaEncuesta){
                                    $respuesta = $answer->texto_opcion_encuesta;
                                }
                                $record[] = $respuesta;
                                if($question->puntaje_pregunta_encuesta) {
                                    $puntajeOpcion = "";
                                    if($answer instanceof RespuestaEncuesta) {
                                        $puntajeOpcion = $answer->puntaje_opcion_encuesta;
                                    }
                                    $record[] = $puntajeOpcion;
                                }

                            break;

                            case PreguntaEncuesta::getType('multiple'):
                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answerop = isset($answers[$key]) ? $answers[$key] : [];
                                foreach ($answerop as $option) {
                                    if($option instanceof RespuestaEncuesta){
                                        $respuesta.= "{$option->texto_opcion_encuesta} ";
                                    }
                                }
                                $record[] = $respuesta;
                            break;

                            case PreguntaEncuesta::getType('upload'):
                                $respuesta = '';
                                $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}";
                                $answer = isset($answers[$key]) ? $answers[$key] : '';
                                if($answer instanceof RespuestaEncuesta){
                                    $respuesta = $answer->texto_respuesta_encuesta;
                                }
                                $record[] = $respuesta;
                            break;

                            case PreguntaEncuesta::getType('matriz'):

                                if($matriz["{$question->codigo_pregunta_encuesta}_x"]->count() > 0) {
                                    foreach ($matriz["{$question->codigo_pregunta_encuesta}_x"] as $choice) {
                                       foreach ($matriz["{$question->codigo_pregunta_encuesta}_y"] as $choicey) {
                                            $respuesta = '';
                                            $key = "{$usuario->codigo_usuario}_{$question->codigo_pregunta_encuesta}_x{$choice->codigo_opcion_encuesta}_y{$choicey->codigo_opcion_encuesta}";
                                            $answer = isset($answers[$key]) ? $answers[$key] : '';
                                            if($answer instanceof RespuestaEncuesta){
                                                $respuesta = $answer->texto_respuesta_encuesta;
                                            }
                                            $record[] = $respuesta;
                                        }
                                    }
                                }
                            break;
                        }
                    }
                }

                // $record[] = 0;
            
                $data[] = $record;

                $item++;
            }

            $txtcreate = null;
            switch ($program->codigo_convocatoria){    
                case Convocatoria::getProgram('award_innova'):
                    $txtcreate = 'Reporte Innova';
                break;

                case Convocatoria::getProgram('participants_only'):
                    $txtcreate = 'Reporte Innova Aldea';
                break;
            }

            Excel::create($txtcreate, function($excel) use($header, $data, $txtcreate)
            {
                $excel->sheet($txtcreate, function($sheet) use($header, $data)
                {
                    // Titles
                    $sheet->appendRow($header);
                    // Auto Filters
                    $sheet->setAutoFilter($range = false);
                    // Data
                    $sheet->rows($data);
                });
            })->export('xlsx');
        }
        abort(500);
    }
}