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

use App\Models\Core\Convocatoria, App\Models\Core\OrientacionConvocatoria, App\Models\Core\RespuestaEncuesta, App\Models\Core\SectorInteres, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\Fase, App\Models\Core\Encuesta, App\Models\Core\PreguntaEncuesta, App\Models\Core\OpcionPreguntaEncuesta, App\Models\Core\Ciudad, App\Models\Core\NivelEducacion, App\Models\Core\TipoCampoPregunta;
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
            $header = $data = [];

            $program = Convocatoria::find($request->program);
            if(!$program instanceof Convocatoria){
                abort(404);
            }
            // Preparar preguntas
            $survey = Encuesta::find($program->codigo_encuesta);
            if(!$survey instanceof Encuesta){
                abort(404);
            }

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

            switch ($program->codigo_orientacion_convocatoria) {
                case OrientacionConvocatoria::getOrientation('user'):
                    switch ($program->codigo_convocatoria){
                        default :
                            // Recuperar Usuarios
                            $query = RegistroFaseUsuario::query();
                            $query->select('registro_fase_usuario.codigo_usuario', 'fecha_registro_fase_usuario', 'hora_registro_fase_usuario', 'registro_fase_usuario.codigo_fase', 'convocatoria.codigo_convocatoria','codigo_orientacion_convocatoria','numero_registro_convocatoria',  DB::raw("trim(initcap(nombre_ciudad)) as nombre_ciudad"), DB::raw("trim(initcap(distrito_ciudad)) as distrito_ciudad"),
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
                            $query->join('core.registro_convocatoria', 'registro_fase_usuario.codigo_registro_convocatoria', '=', 'registro_convocatoria.codigo_registro_convocatoria');

                            // City / Country
                            $query->leftjoin('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
                            $query->leftjoin('core.pais', 'ciudad.codigo_pais', '=', 'pais.codigo_pais');


                            $query->leftjoin('core.pais_institucion', function($join) {
                                $join->on('pais.codigo_pais', '=', 'pais_institucion.codigo_pais')
                                    ->where('pais_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                                    ->where('pais_institucion.codigo_estado', '=', Estado::getState('active'));
                            });
                            $query->where('ciudad.codigo_estado', '=', Estado::getState('active'));
                            $query->whereNotNull('distrito_ciudad');
                            $query->whereRaw("distrito_ciudad != ''");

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

                            if(Input::has('number_register') ){
                                $query->where('registro_convocatoria.numero_registro_convocatoria', '=', Input::get('number_register'));
                            }

                            if(Input::has('city')){
                                $query->where('usuario.codigo_ciudad', Input::get('city'));
                            }

                            $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
                            $query-> where('convocatoria.codigo_estado', Estado::getState('active'));
                            $query-> orderBy('numero_registro_convocatoria','asc');
                            $usuarios = $query->get();

                            // Prepare header
                            $header = [];
                            $header[] = 'Número';
                            $header[] = 'Email';
                            $header[] = 'Usuario';
                            $header[] = 'Ciudad';
                            $header[] = 'Departamento';
                            $header[] = 'Fecha registro';

                            foreach ($arQuestions as $question) {
                                if(!in_array($question->tipo_campo_pregunta, [TipoCampoPregunta::getTypeQuestion('password'),TipoCampoPregunta::getTypeQuestion('terms_conditions')])) {

                                    switch ($question->tipo_pregunta_encuesta) {

                                        case PreguntaEncuesta::getType('open'):
                                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                                            // Tipo ciudad
                                            if($question->tipo_campo_pregunta == TipoCampoPregunta::getTypeQuestion('municipality')){
                                                $header[] = 'Departamento';
                                            }
                                        break;

                                        case PreguntaEncuesta::getType('single'):
                                            $header[] = strip_tags($question->texto_pregunta_encuesta);

                                        break;

                                        default:
                                            $header[] = strip_tags($question->texto_pregunta_encuesta);
                                        break;
                                    }
                                }
                            }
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

                            $data = collect([]);
                            foreach ($usuarios as $usuario)
                            {
                                unset($record);
                                $record[] = $usuario->numero_registro_convocatoria;
                                $record[] = $usuario->correo_electronico;
                                $record[] = $usuario->nombre_usuario;
                                $record[] = $usuario->nombre_ciudad;
                                $record[] = $usuario->distrito_ciudad;
                                $record[] = $usuario->fecha_registro_fase_usuario.' '.$usuario->hora_registro_fase_usuario;

                                // Questions Survey
                                foreach ($arQuestions as $question)
                                {
                                    if(!in_array($question->tipo_campo_pregunta, [TipoCampoPregunta::getTypeQuestion('password'),TipoCampoPregunta::getTypeQuestion('terms_conditions')]))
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
                                                if($question->tipo_campo_pregunta == TipoCampoPregunta::getTypeQuestion('municipality')){
                                                    $key = "{$answer->texto_respuesta_encuesta}";
                                                    $city = isset($cities[$key]) ? $cities[$key] : '';
                                                    if($city instanceof Ciudad){
                                                        $respuesta = $city->distrito_ciudad;
                                                        $record[] = $city->nombre_ciudad;
                                                    }
                                                }
                                                // Tipo Sector interes
                                                if($question->tipo_campo_pregunta == TipoCampoPregunta::getTypeQuestion('ciiu')){
                                                    $respuesta = isset($sectors[$answer->texto_respuesta_encuesta]) ? $sectors[$answer->texto_respuesta_encuesta] : '';
                                                }
                                                // Tipo nivel educación
                                                if($question->tipo_campo_pregunta == TipoCampoPregunta::getTypeQuestion('level_study')){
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
                                        }
                                    }
                                }
                                $data[] = $record;
                            }
                        break;
                    }
                    break;

                case OrientacionConvocatoria::getOrientation('entity'):
                    switch ($program->codigo_convocatoria){
                        case Convocatoria::getProgram('invitation_entrepreneurs'):
                            $result = Innpulsa::getResultExportAldea($arQuestions, $program);
                            $header = $result->headers;
                            $data = $result->data;
                        break;
                        default :
                            // 
                        break;
                    }
                    break;    
            } 
            Excel::create("Aplicaciones", function($excel) use($header, $data)
            {
                $excel->sheet('Aplicaciones', function($sheet) use($header, $data)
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
}