<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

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
        if($request->has('c'))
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
            
            $query-> where('convocatoria.codigo_convocatoria', $request->c);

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

            $body = '';
            $header = '';
            $arPreguntas = [];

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

            // Preparar Respuestas 
            $query = RespuestaEncuesta::query();
            $query->select('texto_opcion_encuesta','puntaje_opcion_encuesta','pregunta_encuesta.codigo_pregunta_encuesta', 'respuesta_encuesta.texto_respuesta_encuesta', 'respuesta_encuesta.codigo_opcion_encuesta', 'respuesta_encuesta.cor_codigo_opcion_encuesta', 'respuesta_encuesta.codigo_usuario');
            $query->join('core.pregunta_encuesta', 'respuesta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
            $query->leftjoin('core.opcion_encuesta','respuesta_encuesta.codigo_opcion_encuesta','=','opcion_encuesta.codigo_opcion_encuesta');

            $query->where('pregunta_encuesta.codigo_encuesta', $survey->codigo_encuesta);
            $query->whereIn('respuesta_encuesta.codigo_usuario', $usuarios->pluck('codigo_usuario')->all());
            $query->where('respuesta_encuesta.codigo_estado', Estado::getState('active'));
            $allAnswers = $query->get();

            // Preparar Opciones Matrix
            $query = OpcionPreguntaEncuesta::query();
            $query->select('opcion_encuesta.*');
            $query->join('core.pregunta_encuesta', 'opcion_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
            $query->join('core.encuesta', 'pregunta_encuesta.codigo_encuesta', '=', 'encuesta.codigo_encuesta');

            $query->where('encuesta.codigo_encuesta', $survey->codigo_encuesta);
            $query->where('opcion_encuesta.codigo_estado', Estado::getState('active'));
            $query->orderBy('orden_opcion_encuesta', 'asc');
            $query->orderBy('codigo_opcion_encuesta', 'asc');
            $arChoices = $query->get();

            // Preparar Ciudades
            $cities = Ciudad::select('ciudad.*')->where('ciudad.codigo_estado', Estado::getState('active'))->get();
            
            // Preparar esectores de interes
            $sectors = SectorInteres::select('sector_interes.*')->get();

            // Preparar nivel de educación
            $levelsEducation = NivelEducacion::select('nivel_educacion.*')->get();

            $header.= "<td>Item</td>";
            $header.= "<td>Email</td>";
            $header.= "<td>Usuario</td>";
            $header.= "<td>Proyecto / Empresa</td>";
            $header.= "<td>Tipo</td>";
            $header.= "<td>Nit</td>";
            $header.= "<td>Fecha registro</td>";

            foreach ($arQuestions as $question) {
                if(!in_array($question->tipo_campo_pregunta, [6, 7])) {

                    switch ($question->tipo_pregunta_encuesta) {

                        case PreguntaEncuesta::getType('matriz'):
                            // Choices closed questions
                            $arChoicesx = $arChoices->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'));
                            $arChoicesy = $arChoices->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'));
                            
                            if($arChoicesx->count() > 0) {
                                foreach ($arChoicesx as $choice) {
                                   foreach ($arChoicesy as $choicey) {
                                        $header.= sprintf('<td>%s %s %s</td>', utf8_decode($question->texto_pregunta_encuesta), utf8_decode($choice->texto_opcion_encuesta), utf8_decode($choicey->texto_opcion_encuesta));
                                    }
                                }
                            }

                        break;

                        case PreguntaEncuesta::getType('single'):

                            $header.= "<td>".utf8_decode($question->texto_pregunta_encuesta)."</td>";
                            if($question->puntaje_pregunta_encuesta) {
                                $header.= "<td>Puntaje</td>"; 
                            }

                        break;
                        
                        default:
                            $header.= "<td>".utf8_decode($question->texto_pregunta_encuesta)."</td>";
                        break;
                    }
                }
            }
            $header.= "<td>Puntaje Total</td>"; 

            $item = 1;
            foreach ($usuarios as $usuario) 
            {     
                $answers = $allAnswers->where('codigo_usuario', $usuario->codigo_usuario);

                $body .= "<tr><td>$item</td>";
                $body .= "<td>{$usuario->correo_electronico}</td>";
                $body .= "<td>{$usuario->nombre_usuario}</td>";
                $body .= "<td>{$usuario->nombre_proyecto}</td>";
                $body .= "<td>{$usuario->nombre_clase_emprendimiento}</td>";
                $body .= "<td>{$usuario->nit}</td>";
                $body .= "<td>{$usuario->fecha_registro_fase_usuario} {$usuario->hora_registro_fase_usuario}</td>";

                $puntajeTotal = 0;
                $admin_management = 0;
                $human_management = 0;
                $financial_management = 0;
                $comercial_management = 0;
                $production_management = 0;

                $score_admin_management = $answers->where('codigo_pregunta_encuesta', 1261)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1262)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1263)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1264)->first()->puntaje_opcion_encuesta;

                $admin_management = round($score_admin_management/4);

                $score_human_management = $answers->where('codigo_pregunta_encuesta', 1265)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1266)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1267)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1268)->first()->puntaje_opcion_encuesta;

                $human_management = round($score_human_management/4);

                $score_financial_management = $answers->where('codigo_pregunta_encuesta', 1269)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1270)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1271)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1272)->first()->puntaje_opcion_encuesta;

                $financial_management = round($score_financial_management/4);

                $score_comercial_management = $answers->where('codigo_pregunta_encuesta', 1273)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1274)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1275)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1276)->first()->puntaje_opcion_encuesta;

                $comercial_management = round($score_comercial_management/4);

                $score_production_management = $answers->where('codigo_pregunta_encuesta', 1277)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1278)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1279)->first()->puntaje_opcion_encuesta+$answers->where('codigo_pregunta_encuesta', 1280)->first()->puntaje_opcion_encuesta;

                $production_management = round($score_production_management/4);
                foreach ($arQuestions as $question) { 
                    if(!in_array($question->tipo_campo_pregunta, [6, 7])) {  
                        // Seleccionar collecion de respuestas 
                        // Pintar respuesta
                        switch ($question->tipo_pregunta_encuesta) {
                            case PreguntaEncuesta::getType('open'):
                                $filter = $answers->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->first();
                                $respuesta = $filter['texto_respuesta_encuesta'];
                                
                                // Tipo ciudad
                                if($question->tipo_campo_pregunta == 5){
                                    $city = $cities->where('codigo_ciudad', intval($filter['texto_respuesta_encuesta']))->first();
                                    if($city instanceof Ciudad) {
                                        $respuesta = "{$city->nombre_ciudad} - {$city->distrito_ciudad}";
                                    }
                                }
                                // Tipo Sector interes
                                if($question->tipo_campo_pregunta == 16){
                                    $sector = $sectors->where('codigo_sector_interes', intval($filter['texto_respuesta_encuesta']))->first();
                                    if($sector instanceof SectorInteres) {
                                        $respuesta = "{$sector->nombre_sector_interes}";
                                    }
                                }
                                // Tipo nivel educación
                                if($question->tipo_campo_pregunta == 17){
                                    $levels = $levelsEducation->where('codigo_nivel_educacion', intval($filter['texto_respuesta_encuesta']))->first();
                                    if($levels instanceof NivelEducacion) {
                                        $respuesta = "{$levels->nombre_nivel_educacion}";
                                    }
                                }
                                $body.= "<td>".utf8_decode($respuesta)."</td>"; 
                            break;

                            case PreguntaEncuesta::getType('single'):
                                $filter = $answers->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->first();
                                $opcion = $arChoices->where('codigo_opcion_encuesta', intval(trim($filter['codigo_opcion_encuesta'])))->first();
                        
                                $respuesta = "";
                                if($filter['texto_opcion_encuesta'] != "") {
                                    $respuesta = "{$filter['texto_opcion_encuesta']}";

                                }
                                $body.= "<td>".utf8_decode($respuesta)."</td>"; 

                                if($question->puntaje_pregunta_encuesta) { 
                                    $puntajeOpcion = "";
                                    if($filter['puntaje_opcion_encuesta'] != "") {
                                        $puntajeOpcion = "{$filter['puntaje_opcion_encuesta']}";
                                    }                                   
                                    $body.= "<td>$puntajeOpcion</td>"; 
                                }

                            break;

                            case PreguntaEncuesta::getType('multiple'):
                           
                                $filter = $answers->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta);
                                foreach ($filter as $answer) {
                                    $respuesta = "";
                                    $opcion = $answers->where('codigo_opcion_encuesta', $answer->codigo_opcion_encuesta)->first();
                                    if($opcion instanceof RespuestaEncuesta) {
                                        $respuesta .= " {$opcion->texto_opcion_encuesta} ";
                                    }
                                }
                                $body.= "<td>".utf8_decode($respuesta)."</td>"; 
                            break;

                            case PreguntaEncuesta::getType('upload'):
                                $filter = $answers->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->first();
                                $body.= "<td>{$filter['texto_respuesta_encuesta']}</td>";       
                            break;

                            case PreguntaEncuesta::getType('matriz'):

                                // Choices closed questions
                                $arChoicesx = $arChoices->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('x'));
                                $arChoicesy = $arChoices->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->where('eje_opcion', OpcionPreguntaEncuesta::getAxis('y'));
                                
                                if($arChoicesx->count() > 0) {
                                    foreach ($arChoicesx as $choice) {
                                       foreach ($arChoicesy as $choicey) {
                                            $filter = $answers->where('codigo_pregunta_encuesta', $question->codigo_pregunta_encuesta)->where('codigo_opcion_encuesta', $choicey->codigo_opcion_encuesta)->where('cor_codigo_opcion_encuesta',  $choice->codigo_opcion_encuesta)->first();
                                            $body.= "<td>{$filter['texto_respuesta_encuesta']}</td>";       
                                        }
                                    }
                                }
                            break;

                            default:
                                $body.= "<td></td>"; 
                            break;
                        }
                    }
                    $puntajeTotal = $admin_management + $human_management + $financial_management + $comercial_management + $production_management;
                     
                }  
                $body.= "<td>$puntajeTotal</td>";     
                $body .= '</tr>';
                $item++;
            }
            $output = "<table border=\"1\"><tr>$header</tr> $body</table>";             
        }
    
        $headers = [
            'Pragma' => 'public',
            'Expires' => 'public',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Cache-Control' => 'private',
            'Content-Type' => 'application/vnd.ms-excel',
            'Content-Disposition' => 'attachment; filename=proyectos_innpulsa_'.date('Y-m-d').'.xls',
            'Content-Transfer-Encoding' => ' binary'
        ];
        return Response::make($output, 200, $headers);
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
                    // $data = [];
                    // $data['_template'] = 'emails.program.notification';
                    // $data['_subject'] = 'Notificacion'; 
                    // // Data Template
                    // $data['comment'] = 'Puedes visualizar la información de la convocatoria en la que aplicaste';
                    // $data['_to'] = $user->correo_electronico;
                    // $data['_to_name'] = $user->nombre_usuario;
                    // $data['_inst'] = session('institution')->codigo_institucion;
                    // SendEmail::notification($data);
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
