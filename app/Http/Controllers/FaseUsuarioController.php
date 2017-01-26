<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use DB, Lang, App, Log, SendEmail, Response;
use TuProyecto;
use App\Models\Core\Convocatoria, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Seguridad\Usuario, App\Models\Core\Fase, App\Models\Core\AsignacionJurado, App\Models\Core\ResultadoEvaluation;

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
                switch ($program->codigo_convocatoria)                        {
                    case Convocatoria::getProgram('invitation_entrepreneurs'):
                        $respuesta = response()->json(RegistroFaseUsuario::getParticipants($program));
                    break;

                    case Convocatoria::getProgram('award_innova'):
                        $respuesta = response()->json(RegistroFaseUsuario::getAwardInnova($program));
                    break;

                    case Convocatoria::getProgram('participants_only'):
                        $respuesta = response()->json(RegistroFaseUsuario::getAwardInnova($program));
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
                list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);
                if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                    abort(403);
                }

                $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
                if(!$registerPhase instanceof RegistroFaseUsuario) {
                    abort(404);
                }

                $dataUser = Usuario::getUserByEntity($registerPhase->codigo_usuario);
                if(!$dataUser instanceof Usuario) {
                    abort(404);
                }

                $phase = Fase::find($registerPhase->codigo_fase);
                if(!$phase instanceof Fase) {
                    abort(404);
                }

                $program = Convocatoria::find($phase->codigo_convocatoria);
                if(!$program instanceof Convocatoria) {
                    abort(404);
                }

                // Set turn on-off
                $registerPhase->visualizacion_usuario = $request->turn;

                switch ($phase->codigo_fase) {
                    case Fase::getIdPhase('one_challenge'):

                        if($request->total_evaluation <= 55) {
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
                            }
                        }else{
                            // phase 1 complete
                            $registerPhase->codigo_estado = Estado::getState('forward');

                            // Insert Register Phase User
                            $register = new RegistroFaseUsuario;
                            $register->codigo_fase = Fase::getIdPhase('challenge_1.2');
                            $register->codigo_usuario = $registerPhase->codigo_usuario;
                            $register->fecha_registro_fase_usuario = $registerPhase->fecha_registro_fase_usuario;
                            $register->hora_registro_fase_usuario = $registerPhase->hora_registro_fase_usuario;
                            $register->codigo_estado = Estado::getState('active');
                            $register->visualizacion_usuario = false;
                            $register->save();

                            $jury = collect([157400, 81952, 154947]);

                            // Insert Assignment
                            $assignment = new AsignacionJurado;
                            $assignment->codigo_usuario =  $jury->random();
                            $assignment->codigo_estado = Estado::getState('active');
                            $assignment->fecha_asignacion_jurado = date('Y-m-d');
                            $assignment->hora_asignacion_jurado = date('H:i:s');
                            $assignment->codigo_registro_fase_usuario = $register->codigo_registro_fase_usuario;
                            $assignment->save();
                        }

                    break;

                    case Fase::getIdPhase('challenge_1.2'):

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

                        // $evaluation = ResultadoEvaluation::where('seg_codigo_usuario', $registerPhase->codigo_usuario)->where('codigo_evaluacion_emprendimiento',$phase->codigo_evaluacion_emprendimiento)->first();

                        // if($evaluation instanceof ResultadoEvaluation){
                        //     if($request->total_evaluation >= 60 && $request->total_evaluation <= 85){
                        //         // phase 1.2 complete
                        //         $registerPhase->codigo_estado = Estado::getState('forward');

                        //         // Insert Register Phase User
                        //         $register = new RegistroFaseUsuario;
                        //         $register->codigo_fase = Fase::getIdPhase('two_challenge');
                        //         $register->codigo_usuario = $registerPhase->codigo_usuario;
                        //         $register->fecha_registro_fase_usuario = date('Y-m-d');
                        //         $register->hora_registro_fase_usuario = date('H:i:s');
                        //         $register->codigo_estado = Estado::getState('active');
                        //         $register->visualizacion_usuario = false;
                        //         $register->save();
                        //     }
                        //     $data = [];
                        //     $data['_template'] = 'emails.program.notification';
                        //     $data['_subject'] = 'Conoce los resultados de tu aplicación Reto1 - ALDEA';
                        //     // Data Template
                        //     $data['comment'] = Lang::get('program.mail.body');
                        //     $data['_to'] = $dataUser->correo_electronico;
                        //     $data['_to_name'] = ucwords(strtolower($dataUser->user_name));
                        //     $data['_inst'] = session('institution')->codigo_institucion;
                        //     $data['_url_action'] = sprintf("/%s/%s/%s", 'proyecto',$dataUser->nickname_usuario,'convocatorias');
                        //     SendEmail::notification($data);

                        //     $onePhase = RegistroFaseUsuario::where('codigo_fase', Fase::getIdPhase('one_challenge'))->where('codigo_usuario',$registerPhase->codigo_usuario)->first();
                        //     $onePhase->visualizacion_usuario = true;
                        //     $onePhase->save();

                        //     $registerPhase->visualizacion_usuario = true;
                        // }
                    break;

                    case Fase::getIdPhase('two_challenge'):
                        //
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