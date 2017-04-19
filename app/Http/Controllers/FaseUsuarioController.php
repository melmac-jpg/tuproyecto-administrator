<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use DB, Lang, App, Log, SendEmail, Response, Auth;
use TuProyecto;
use App\Models\Core\Convocatoria, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Seguridad\Usuario, App\Models\Core\Fase, App\Models\Core\AsignacionJurado, App\Models\Core\ResultadoEvaluation, App\Models\Core\UsuarioEncuesta, App\Models\Core\OrientacionConvocatoria, App\Models\Core\GrupoItemEval, App\Models\Core\DetalleVoucher, App\Models\Core\Voucher;

class FaseUsuarioController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $respuesta = null;
        if ($request->ajax()) {
            if($request->has('program')) {
                $program = Convocatoria::find($request->program);
                if(!$program instanceof Convocatoria) {
                    abort(404);
                }
                $respuesta = null;
                switch ($program->codigo_orientacion_convocatoria) {
                    case OrientacionConvocatoria::getOrientation('user'):
                        switch ($program->codigo_convocatoria){
                            default :
                                $respuesta = RegistroFaseUsuario::getProgramUser($program);
                            break;
                        }
                        break;

                    case OrientacionConvocatoria::getOrientation('entity'):
                        switch ($program->codigo_convocatoria){
                            case Convocatoria::getProgram('invitation_entrepreneurs'):
                                $respuesta =  RegistroFaseUsuario::getParticipants($program);
                            break;
                            default :
                                //
                            break;
                        }
                        break;
                }

                return $respuesta;
            }
        }
        abort(404);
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
        if ($request->ajax()) {

            DB::beginTransaction();
            try {
                // Decrypt src-params
                list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($id);
                if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código de registro fase no es un número ']);
                }

                $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
                if(!$registerPhase instanceof RegistroFaseUsuario) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código de registro fase no se encuentra en el sistema ']);
                }

                $dataUser = Usuario::getUserByEntity($registerPhase->codigo_usuario);
                if(!$dataUser instanceof Usuario) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'La entidad no pertenece a un usuario registrado.']);
                }

                $phase = Fase::find($registerPhase->codigo_fase);
                if(!$phase instanceof Fase) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'No se encontro la fase']);
                }

                $program = Convocatoria::find($phase->codigo_convocatoria);
                if(!$program instanceof Convocatoria) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'No se encontro la convocatoria']);
                }

                // Set turn on-off
                $registerPhase->visualizacion_usuario = $request->turn;

                switch ($phase->codigo_fase) {
                    case Fase::getIdPhase('one_challenge'):

                        // Scoring of the survey
                        $scoringSurvey = UsuarioEncuesta::where('codigo_encuesta', 49 )->where('codigo_usuario',$registerPhase->codigo_usuario)->first();

                        if($scoringSurvey instanceof UsuarioEncuesta){
                            if($scoringSurvey->puntaje_total_encuesta <= $phase->rango_inferior_evaluacion) {
                                if($request->turn){
                                    $data = [];
                                    $data['_template'] = 'emails.program.notification';
                                    $data['_subject'] = 'Conoce los resultados de tu aplicación Reto1 - ALDEA';
                                    // Data Template
                                    $data['comment'] = Lang::get('program.mail.body');
                                    $data['_to'] = $dataUser->correo_electronico;
                                    $data['_to_name'] = ucwords(strtolower($dataUser->user_name));
                                    $data['_inst'] = session('institution')->codigo_institucion;
                                    $data['_url_action'] = sprintf("/%s/%s/%s", 'proyecto',$dataUser->nickname_usuario,'convocatorias');
                                    SendEmail::notification($data);

                                    $registerPhase->visualizacion_usuario = true;
                                    $registerPhase->notificacion_cambio_registro_fase = date('Y-m-d H:m:s');
                                    $registerPhase->notificacion_registro_fase_usuario = true;
                                    $registerPhase->seg_codigo_usuario = Auth::user()->codigo_usuario;
                                    $registerPhase->rango_inferior_eval_fase = $phase->rango_inferior_evaluacion;
                                }
                            }else{
                                // phase 1 complete
                                // Previous Insert Register
                                $register = RegistroFaseUsuario::where('codigo_usuario', $registerPhase->codigo_usuario)->where('codigo_fase',Fase::getIdPhase('challenge_1.2'))->where('codigo_registro_convocatoria',$registerPhase->codigo_registro_convocatoria)->first();

                                if(!$register instanceof RegistroFaseUsuario ){
                                    $registerPhase->codigo_estado = Estado::getState('forward');

                                    // Insert Register Phase User
                                    $register = new RegistroFaseUsuario;
                                    $register->codigo_fase = Fase::getIdPhase('challenge_1.2');
                                    $register->codigo_usuario = $registerPhase->codigo_usuario;
                                    $register->fecha_registro_fase_usuario = $registerPhase->fecha_registro_fase_usuario;
                                    $register->hora_registro_fase_usuario = $registerPhase->hora_registro_fase_usuario;
                                    $register->codigo_registro_convocatoria = $registerPhase->codigo_registro_convocatoria;
                                    $register->codigo_estado = Estado::getState('active');
                                    $register->visualizacion_usuario = false;
                                    $register->save();

                                    $juries = collect([157400, 81952, 154947, 168384, 81274]);

                                    // Insert Assignment
                                    $assignment = new AsignacionJurado;
                                    $assignment->codigo_usuario =  $juries->random();
                                    $assignment->codigo_estado = Estado::getState('active');
                                    $assignment->fecha_asignacion_jurado = date('Y-m-d');
                                    $assignment->hora_asignacion_jurado = date('H:i:s');
                                    $assignment->codigo_registro_fase_usuario = $register->codigo_registro_fase_usuario;
                                    $assignment->save();

                                    $registerPhase->notificacion_cambio_registro_fase = date('Y-m-d H:m:s');
                                    $registerPhase->notificacion_registro_fase_usuario = true;
                                    $registerPhase->seg_codigo_usuario = Auth::user()->codigo_usuario;
                                    $registerPhase->rango_inferior_eval_fase = $phase->rango_inferior_evaluacion;
                                }
                            }
                        }

                    break;

                    case Fase::getIdPhase('challenge_1.2'):

                    	// Scoring of the evaluation
                        $scoringEvaluation = ResultadoEvaluation::join('core.asignacion_jurado', 'asignacion_jurado.codigo_asignacion_jurado', '=', 'resultado_evaluacion_emprendimiento.codigo_asignacion_jurado')
                        	->where('asignacion_jurado.codigo_registro_fase_usuario', $registerPhase->codigo_registro_fase_usuario)
                        	->where('resultado_evaluacion_emprendimiento.codigo_estado', Estado::getState('active'))->first();

                        if(!$scoringEvaluation instanceof ResultadoEvaluation) {
                            DB::rollback();
                            return response()->json(['success' => true, 'message' => 'El emprendimiento no ha sido evaluado en reto 1.2']);
                        }

                        // Previous Insert Register
                        $register = RegistroFaseUsuario::where('codigo_usuario', $registerPhase->codigo_usuario)->where('codigo_fase',Fase::getIdPhase('two_challenge'))->where('codigo_registro_convocatoria',$registerPhase->codigo_registro_convocatoria)->first();

                        if(!$register instanceof RegistroFaseUsuario ){
                            if($scoringEvaluation->puntaje_total_eval_emprendi >= $phase->rango_inferior_evaluacion && $scoringEvaluation->puntaje_total_eval_emprendi <= $phase->rango_superior_evaluacion) {
                                // phase 1.2 complete
                                $registerPhase->codigo_estado = Estado::getState('forward');

                                // Insert Register Phase User
                                $register = new RegistroFaseUsuario;
                                $register->codigo_fase = Fase::getIdPhase('two_challenge');
                                $register->codigo_usuario = $registerPhase->codigo_usuario;
                                $register->fecha_registro_fase_usuario = date('Y-m-d');
                                $register->hora_registro_fase_usuario = date('H:i:s');
                                $register->codigo_estado = Estado::getState('active');
                                $register->codigo_registro_convocatoria = $registerPhase->codigo_registro_convocatoria;
                                $register->visualizacion_usuario = false;

                                $register->save();
                            }

                            $data = [];
                            $data['_template'] = 'emails.program.notification';
                            $data['_subject'] = 'Conoce los resultados de tu aplicación Reto1 - ALDEA';
                            // Data Template
                            $data['comment'] = Lang::get('program.mail.body');
                            $data['_to'] = $dataUser->correo_electronico;
                            $data['_to_name'] = ucwords(strtolower($dataUser->user_name));
                            $data['_inst'] = session('institution')->codigo_institucion;
                            $data['_url_action'] = sprintf("/%s/%s/%s", 'proyecto',$dataUser->nickname_usuario,'convocatorias');
                            SendEmail::notification($data);

                            $onePhase = RegistroFaseUsuario::where('codigo_fase', Fase::getIdPhase('one_challenge'))->where('codigo_usuario',$registerPhase->codigo_usuario)->first();
                            $onePhase->visualizacion_usuario = true;
                            $onePhase->save();

                            $registerPhase->visualizacion_usuario = true;
                            $registerPhase->notificacion_cambio_registro_fase = date('Y-m-d H:m:s');
                            $registerPhase->notificacion_registro_fase_usuario = true;
                            $registerPhase->seg_codigo_usuario = Auth::user()->codigo_usuario;
                            $registerPhase->rango_inferior_eval_fase = $phase->rango_inferior_evaluacion;
                            $registerPhase->rango_superior_eval_fase = $phase->rango_superior_evaluacion;
                        }

                    break;

                    case Fase::getIdPhase('two_challenge'):
                        // Groups Item Evaluation
                        $query = GrupoItemEval::query();
                        $query->select('texto_comentario_documentador','item_evaluacion_emprendimiento.codigo_grupo_item_eval','nombre_grupo_item_eval', 'promedio_conmutado');
                        $query->join('core.item_evaluacion_emprendimiento', 'grupo_item_eval.codigo_grupo_item_eval', '=', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');

                        $query->leftjoin('core.comen_documentador', function($join) use($registerPhase, $phase ){
                            $join->on('comen_documentador.codigo_grupo_item_eval', '=', 'grupo_item_eval.codigo_grupo_item_eval')
                                ->where('comen_documentador.codigo_estado', '=', Estado::getState('active'))
                                ->where('comen_documentador.codigo_registro_fase_usuario', '=', $registerPhase->codigo_registro_fase_usuario);
                        });

                        $query->where('codigo_evaluacion_emprendimiento', $phase->codigo_evaluacion_emprendimiento);
                        $query->where('item_evaluacion_emprendimiento.codigo_estado', Estado::getState('active'));
                        $query->orderBy('grupo_item_eval.orden_grupo_item_eval','asc');
                        $query->groupBy('grupo_item_eval.codigo_grupo_item_eval','item_evaluacion_emprendimiento.codigo_grupo_item_eval','nombre_grupo_item_eval','texto_comentario_documentador');
                        $groups = $query->get();


                        $promedio_total = 0;
                        $llaves_acceso = 0;
                        foreach ($groups as $group) {
                            $promedio_grupo = GrupoItemEval::generalAverageGroup($group, $registerPhase->codigo_usuario);

                            if( in_array($group->codigo_grupo_item_eval, [GrupoItemEval::getGroup('enterprising_team')]) ) {
                                $promedio_total += ( ($promedio_grupo / 100) * 40);
                            }elseif ( in_array($group->codigo_grupo_item_eval, [GrupoItemEval::getGroup('market'), GrupoItemEval::getGroup('product')]) ) {
                                $promedio_total += ( ($promedio_grupo / 100) * 25);
                            }elseif ( in_array($group->codigo_grupo_item_eval, [GrupoItemEval::getGroup('productive_chains')]) ) {
                                $promedio_total += ( ($promedio_grupo / 100) * 10);
                            }

                            // Llaves de acceso
                            if($promedio_grupo >= 70){
                                if( in_array($group->codigo_grupo_item_eval, [GrupoItemEval::getGroup('enterprising_team'), GrupoItemEval::getGroup('market'), GrupoItemEval::getGroup('product')]) ) {
                                    $llaves_acceso += 20000000;
                                }
                            }
                        }

                        $llaves_acceso = round($promedio_total) >= 70 ? $llaves_acceso : 0;

                        if($llaves_acceso > 0){

                            // phase 2 complete
                            $registerPhase->codigo_estado = Estado::getState('forward');

                            // Insert Register Phase User
                            $register = new RegistroFaseUsuario;
                            $register->codigo_fase = Fase::getIdPhase('three_challenge');
                            $register->codigo_usuario = $registerPhase->codigo_usuario;
                            $register->fecha_registro_fase_usuario = date('Y-m-d');
                            $register->hora_registro_fase_usuario = date('H:i:s');
                            $register->codigo_estado = Estado::getState('no_linked');
                            $register->codigo_registro_convocatoria = $registerPhase->codigo_registro_convocatoria;
                            $register->visualizacion_usuario = false;
                            $register->save();

                            $usuario_entidad = Usuario::getUserByEntity($registerPhase->codigo_usuario);

                            $detalleVoucher = new DetalleVoucher;
                            $detalleVoucher->codigo_estado = Estado::getState('active');
                            $detalleVoucher->codigo_usuario = $usuario_entidad->owner_id;
                            $detalleVoucher->codigo_voucher = Voucher::getVoucher('innpulsa');
                            $detalleVoucher->valor_detalle_voucher = $llaves_acceso;
                            $detalleVoucher->saldo_detalle_voucher = $llaves_acceso;
                            $detalleVoucher->fecha_detalle_voucher = date('Y-m-d');
                            $detalleVoucher->save();
                        }

                        $registerPhase->codigo_estado = Estado::getState('rejected');
                        $registerPhase->visualizacion_usuario = true;
                        $registerPhase->notificacion_cambio_registro_fase = date('Y-m-d H:m:s');
                        $registerPhase->notificacion_registro_fase_usuario = true;
                        $registerPhase->seg_codigo_usuario = Auth::user()->codigo_usuario;

                    break;

                    case Fase::getIdPhase('three_challenge'):
                        //
                    break;

                    case Fase::getIdPhase('four_challenge'):
                        //
                    break;

                }
                $registerPhase->save();
                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Cambiando visualización', 'visualizacion_usuario' => $request->turn, 'codigo_estado' => $registerPhase->codigo_estado]);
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
