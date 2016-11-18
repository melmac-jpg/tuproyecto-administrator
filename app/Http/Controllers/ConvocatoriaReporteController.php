<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use Excel;
use Custom\Innpulsa;
use TuProyecto;
use DB, Lang, App, Log, SendEmail, Response;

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
        abort(404);
        // if($request->has('c') && $request->has('u'))
        // {
        //     $program = Convocatoria::findOrfail($request->c);

        //     // User
        //     $user = null;

        //     // Decrypt src-params
        //     list($codigo_usuario) = TuProyecto::decryptSrcParams($request->u);
        //     if(!$codigo_usuario || !is_numeric($codigo_usuario)) {
        //         abort(403);
        //     }

        //     switch ($program->codigo_orientacion_convocatoria) {
        //         case OrientacionConvocatoria::getOrientation('entity') :
        //             $user = Usuario::getUserByEntity($codigo_usuario);
        //         break;

        //         case OrientacionConvocatoria::getOrientation('user') :
        //             $user = Usuario::getPersonByUser($codigo_usuario);
        //         break;
        //     }
        //     if(!$user instanceof Usuario){
        //         abort(404);
        //     }

        //     $pdf = App::make('dompdf.wrapper');
        //     $pdf->setPaper('A4', 'letter')->setWarnings(false);

        //     $data = [];
        //     $data['title'] = 'Resultados';
        //     $data['answers'] = RespuestaEncuesta::getUserResponseSurvey($user->codigo_usuario, $program->codigo_encuesta);
        //     $data['user'] = $user;

        //     switch ($program->codigo_convocatoria) {
        //         case Innpulsa::$challenge_reto1:
        //             $data['title'] = 'Resultados Autodiagnóstico';
        //             $pdf->loadHTML(view('reports.program.innpulsa.application', $data)->render());
        //         break;

        //         default:
        //             $pdf->loadHTML(view('reports.program.application', $data)->render());
        //         break;
        //     }

        //     return $pdf->download(sprintf('%s_%s_%s.pdf', 'autodiagnostico', $codigo_usuario, date('Y_m_d')));
        // }
        // abort(404);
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
        if($request->has('program'))
        {
            // Recuperar Usuarios
            $query = RegistroFaseUsuario::query();
            $query->select('registro_fase_usuario.codigo_usuario', 'fecha_registro_fase_usuario', 'hora_registro_fase_usuario', 'registro_fase_usuario.codigo_fase', 'convocatoria.codigo_convocatoria','codigo_orientacion_convocatoria', 'entity.nombre_usuario as nombre_proyecto', 'entity.identificacion_usuario as nit', 'nombre_clase_emprendimiento',

            // Person data
            DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
            DB::raw("person.correo_electronico as correo_electronico") );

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

            $query-> where('convocatoria.codigo_convocatoria', $request->program);

            if($request->has('email')){
                $query->whereRaw("trim(lower(person.correo_electronico)) = trim(lower('{$request->email}'))");
            }

            if($request->has('fecha_inicio')){
                $query->whereBetween('fecha_registro_fase_usuario',[$request->fecha_inicio, $request->fecha_fin]);
            }

            if($request->has('visualizacion')){
                $query->where('registro_fase_usuario.visualizacion_usuario', '=', $request->visualizacion);
            }

            $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
            $query-> where('convocatoria.codigo_estado', Estado::getState('active'));
            $query->orderBy('registro_fase_usuario.fecha_registro_fase_usuario','desc');
            $query->orderBy('registro_fase_usuario.hora_registro_fase_usuario','desc');
            // $usuarios = $query->limit(5)->get();
            $usuarios = $query->get();

            // Preparar preguntas
            $survey = Encuesta::find($request->e);
            $query = PreguntaEncuesta::query();
            $query = $survey->questions();
            $query->select('pregunta_encuesta.*', 'pregunta.cor_codigo_pregunta_encuesta as pregunta_padre', 'pregunta.codigo_opcion_encuesta');
            $query->leftJoin('core.subpregunta_encuesta as pregunta', 'pregunta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta.codigo_pregunta_encuesta');
            $query->leftJoin('core.grupo_pregunta_encuesta', 'pregunta_encuesta.codigo_grupo_pregunta_encuesta', '=', 'grupo_pregunta_encuesta.codigo_grupo_pregunta_encuesta');
            $query->where('pregunta_encuesta.codigo_estado', Estado::getState('active'));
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
            // Preparar respuestas
            $header[] ="Puntaje Total";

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

            $query = RespuestaEncuesta::query();
            $query->select("codigo_usuario",
                DB::raw('
                    SUM(
                        puntaje_opcion_encuesta +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN ( CASE
                                WHEN (
                                    (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                    FROM core.respuesta_encuesta as r1260
                                    WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260) >= 300000
                                )
                                THEN 7.5 ELSE -7.5
                            END)
                        ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1256 and respuesta_encuesta.codigo_opcion_encuesta = 1668)
                            THEN ( CASE
                                WHEN (
                                    (
                                        SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0)) FROM core.respuesta_encuesta as resp
                                        WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                        and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                    ) < 300000
                                )
                                THEN -100 ELSE 0
                            END)
                            ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN (
                                CASE WHEN (
                                    (
                                        (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                        FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                        and ( resp.codigo_pregunta_encuesta = 1236 or
                                            (resp.codigo_pregunta_encuesta = 1393 and resp.codigo_opcion_encuesta = 1842
                                                and resp.cor_codigo_opcion_encuesta in (1856, 1857, 1858) )
                                        )
                                        ) < 300000
                                    )
                                    AND
                                    (
                                        (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                        FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                        and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                        ) < 300000
                                    )
                                ) THEN -100 ELSE 0 END)
                            ELSE 0 END
                        )
                    ) AS total_evaluation
                ')
            );
            $query->join('core.pregunta_encuesta', 'respuesta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
            $query->leftjoin('core.opcion_encuesta','respuesta_encuesta.codigo_opcion_encuesta','=','opcion_encuesta.codigo_opcion_encuesta');

            $query->where('pregunta_encuesta.codigo_encuesta', $survey->codigo_encuesta);
            $query->whereIn('respuesta_encuesta.codigo_usuario', $usuarios->pluck('codigo_usuario')->all());
            $query->whereIn('pregunta_encuesta.codigo_pregunta_encuesta', [1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1256, 1395]);
            $query->where('respuesta_encuesta.codigo_estado', Estado::getState('active'));
            $query->groupBy('codigo_usuario');

            $scoreAnswers = $query->lists('total_evaluation', 'codigo_usuario')->toArray();

            $item = 1;
            $data = collect([]);
            foreach ($usuarios as $usuario)
            {
                $view = true;
                if($request->has('sortby') && $request->has('scoring') ){ 
                    switch ($request->sortby) {
                        case '<':
                                $view = $scoreAnswers[$usuario->codigo_usuario] < $request->scoring ? true : false; 
                            break;
                        case '<=':
                                $view = $scoreAnswers[$usuario->codigo_usuario] <= $request->scoring ? true : false; 
                            break;
                        case '=':
                                $view = $scoreAnswers[$usuario->codigo_usuario] = $request->scoring ? true : false;                            
                            break;  
                        case '>':
                                $view = $scoreAnswers[$usuario->codigo_usuario] > $request->scoring ? true : false; 
                            break;  
                        case '>=':
                                $view = $scoreAnswers[$usuario->codigo_usuario] >= $request->scoring ? true : false; 
                            break;                              
                    }
                }

                if(!$view) {
                    continue;
                }

                unset($record);
                $record[] = $item;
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
                    $puntajeTotal = isset($scoreAnswers[$usuario->codigo_usuario]) ? $scoreAnswers[$usuario->codigo_usuario] : '';
                }

                $record[] = $puntajeTotal;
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
        if ($request->ajax()) {
            try {

                // Decrypt src-params
                list($codigo_usuario) = TuProyecto::decryptSrcParams($request->codigo_usuario);
                if(!$codigo_usuario || !is_numeric($codigo_usuario)) {
                    abort(403);
                }
                $userProject = Usuario::find($codigo_usuario);
                if(!$userProject instanceof Usuario) {
                    abort(404);
                }

                // Decrypt src-params
                list($codigo_fase) = TuProyecto::decryptSrcParams($request->codigo_fase);
                if(!$codigo_fase || !is_numeric($codigo_fase)) {
                    abort(403);
                }

                $phase = Fase::find($codigo_fase);
                if(!$phase instanceof Fase) {
                    abort(404);
                }

                // Mail notification
                $user = Usuario::getUserMail($request->correo);
                if(!$user instanceof Usuario) {
                    abort(404);
                }

                // Set turn on-off
                $registro = RegistroFaseUsuario::where('codigo_usuario', '=', $userProject->codigo_usuario)->where('codigo_fase', '=', $phase->codigo_fase)->where('codigo_estado', '=', Estado::getState('active'))->update(['visualizacion_usuario' => $request->turn]);

                if($request->turn){
                    $data = [];
                    $data['_template'] = 'emails.program.notification';
                    $data['_subject'] = 'Conoce los resultados de tu aplicación Reto1 - ALDEA';
                    // Data Template
                    $data['comment'] = Lang::get('program.mail.body');
                    // $data['_to'] = $user->correo_electronico;
                    $data['_to'] = 'luisa.vergel@innpulsacolombia.com';
                    $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
                    $data['_inst'] = session('institution')->codigo_institucion;
                    $data['_url_action'] = sprintf("/%s/%s/%s", 'proyecto',$userProject->nickname_usuario,'convocatorias');
                    SendEmail::notification($data);
                }

                return response()->json(['success' => true, 'message' => 'Cambiando visualización', 'visualizacion_usuario' => $request->turn]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Email reporte notification', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de enviar el mail']);
            }
        }
        abort(404);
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