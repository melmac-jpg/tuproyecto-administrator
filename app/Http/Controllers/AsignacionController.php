<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log;

use App\Models\Core\AsignacionJurado, App\Models\Core\Estado, App\Models\Core\RegistroFaseUsuario;
use App\Models\Seguridad\Usuario;

class AsignacionController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {

            if($request->has('register')) {

                // Decrypt src-params
                list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->register);
                if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                    abort(403);
                }
                return response()->json(AsignacionJurado::getAssignmentJury($codigo_registro_fase_usuario));
            }
        }
        return view('program.main');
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
        if($request->ajax()) {
            $user = Usuario::find($id);
            if(!$user instanceof Usuario) {
                abort(404);
            }

            // Decrypt src-params
            list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);
            if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                abort(403);
            }

            DB::beginTransaction();
            try {
                $asignmentJury = AsignacionJurado::where('codigo_usuario', '=', $user->codigo_usuario)->where('codigo_registro_fase_usuario','=', $codigo_registro_fase_usuario)->first();
                if($asignmentJury instanceof AsignacionJurado) {
                    if($asignmentJury->codigo_estado != Estado::getState('active') && $asignmentJury->codigo_estado != Estado::getState('evaluated')) {
                        AsignacionJurado::where('codigo_usuario', '=', $user->codigo_usuario)->where('codigo_registro_fase_usuario', '=', $codigo_registro_fase_usuario)->update(['codigo_estado' => Estado::getState('active')]);
                    }
                }else{
                    // Insert Assignment
                    $assignmentJury = new AsignacionJurado;
                    $assignmentJury->codigo_usuario =  $user->codigo_usuario;
                    $assignmentJury->codigo_estado = Estado::getState('active');
                    $assignmentJury->fecha_asignacion_jurado = date('Y-m-d');
                    $assignmentJury->hora_asignacion_jurado = date('H:i:s');
                    $assignmentJury->codigo_registro_fase_usuario = $codigo_registro_fase_usuario;
                    $assignmentJury->save();
                }

                // Prepare response
                $response = AsignacionJurado::buildAssignment(AsignacionJurado::getDataJury($assignmentJury));
                $response->success = true;
                $response->message = 'Su asignación se ha realizado con éxito.';

                // Commit Transaction
                DB::commit();
                return response()->json($response);

            }catch(\Exception $e){
                DB::rollback();
                Log::error($e->getMessage());
                return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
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
    public function destroy(Request $request,$id)
    {
        if($request->ajax()) {
            DB::beginTransaction();
            try {
                // Set removed state
                $assignmentJury = AsignacionJurado::find($request->codigo_asignacion_jurado);
                if(!$assignmentJury instanceof AsignacionJurado) {
                    abort(404);
                }

                if( $assignmentJury->asignacion_cerrada == false){
                    $assignmentJury->codigo_estado = Estado::getState('removed');
                    $assignmentJury->save();
                }else{
                    return response()->json(['success' => false, 'errors' => 'El proyecto ya ha sido evaluado por lo tanto no se puede asignar a otro jurado.']);
                }

                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se eliminio el jurado con exito.']);

            }catch(\Exception $e){
                DB::rollback();
                Log::error($e->getMessage());
                return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
            }
        }
        abort(404);
    }
}
