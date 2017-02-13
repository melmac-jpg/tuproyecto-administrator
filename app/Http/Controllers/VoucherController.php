<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log, View;
use App\Models\Core\DetalleVoucher;

class VoucherController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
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
    {
        if($request->ajax()) {

        //     // Decrypt src-params
        //     list($codigo_usuario) = TuProyecto::decryptSrcParams($request->codigo_usuario);
        //     if(!$codigo_usuario || !is_numeric($codigo_usuario)) {
        //         abort(403);
        //     }

        //     DB::beginTransaction();
        //     try {
        //         $userEntity = Usuario::getUserByEntity($codigo_usuario);

        //         // Insert Detail Voucher 
        //         $assignmentJury = new DetalleVoucher;
        //         $assignmentJury->codigo_usuario =  $user->codigo_usuario;
        //         $assignmentJury->codigo_estado = Estado::getState('active');
        //         $assignmentJury->codigo_voucher = 'codigo_voucher';
        //         $assignmentJury->valor_detalle_voucher = 'valor_detalle_voucher';
        //         $assignmentJury->saldo_detalle_voucher = 'saldo_detalle_voucher';
        //         $assignmentJury->fecha_asignacion_jurado = date('Y-m-d');
               
        //         $assignmentJury->save();

        //         // Prepare response
        //         $response = ResultadoEvaluation::buildResultEvaluation(RegistroFaseUsuario::getRegisterPhase($registerPhase->codigo_registro_fase_usuario));
        //         $response->success = true;

        //         // Commit Transaction
        //         DB::commit();
        //         return response()->json($response);

        //     }catch(\Exception $e){
        //         DB::rollback();
        //         Log::error($e->getMessage());
        //         return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
        //     }
        // }
        // abort(404);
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
