<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log, View, Auth, Input;
use App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\CartaCompromisoCompra;

class CartaCompromisoController extends Controller
{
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
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, $id)
    {
        // Decrypt src-params
        list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($id);
        if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
            abort(403);
        }

        $register = CartaCompromisoCompra::getRegisterCommitment($codigo_registro_fase_usuario);
        if(!$register instanceof RegistroFaseUsuario) {
            abort(404);
        }

        if($request->ajax()) {
            $response = CartaCompromisoCompra::buildCommitmentPurchase($register);
            return response()->json($response);
        }
        return view('program.main');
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
            // Decrypt src-params
            list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);
            if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                abort(403);
            }


            $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
            if(!$registerPhase instanceof RegistroFaseUsuario) {
                abort(404);
            }
            DB::beginTransaction();
            try {

                $commitmentPurchase = CartaCompromisoCompra::where('codigo_registro_fase_usuario', $registerPhase->codigo_registro_fase_usuario)->first();

                if(!$commitmentPurchase instanceof CartaCompromisoCompra) {
                   // commitment Purchase
                    $commitmentPurchase = new CartaCompromisoCompra();
                }
                $commitmentPurchase->codigo_registro_fase_usuario = $registerPhase->codigo_registro_fase_usuario;
                $commitmentPurchase->codigo_usuario = Auth::user()->codigo_usuario;
                $commitmentPurchase->codigo_estado = $request->codigo_estado != null && $request->codigo_estado == Estado::getState('closed') ? Estado::getState('closed') : Estado::getState('active');
                $commitmentPurchase->fecha_carta_compormiso_compra = date('Y-m-d');
                $commitmentPurchase->nombre_empresa = $request->input('nombre_empresa');
                $commitmentPurchase->nombre_representante_legal = $request->input('nombre_representante_legal');
                $commitmentPurchase->apellidos_representante_legal = $request->input('apellidos_representante_legal');
                $commitmentPurchase->identificacion_rep_legal = $request->input('identificacion_rep_legal');
                $commitmentPurchase->ciudad_expedicion_id_rep_legal = $request->input('ciudad_expedicion_id_rep_legal');
                $commitmentPurchase->ciudad_empresa = $request->input('ciudad_empresa');
                $commitmentPurchase->nit_empresa = $request->input('nit_empresa');
                $commitmentPurchase->save();

                // Prepare response
                $response = CartaCompromisoCompra::buildCommitmentPurchase(CartaCompromisoCompra::getRegisterCommitment($registerPhase->codigo_registro_fase_usuario));
                $response->success = true;
                $response->message = 'actualizando carta compromiso';
                // Commit Transaction
                DB::commit();
                return response()->json($response);

            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Actualizacion carta de compromiso', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de al actualizar la carta compromiso compra']);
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
