<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log, View;

use App\Models\Core\DetalleVoucher, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\ResultadoEvaluation, App\Models\Core\Compra;

use App\Models\Seguridad\Usuario;

class VoucherController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if ($request->ajax()) {
			if($request->has('codeDetail')){
				return Compra::getDataPurchases($request->codeDetail);
			}
			return DetalleVoucher::getVoucherDetailInstitution();
		}

        return view('marketplace.voucher.index');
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
            // Decrypt src-params
            list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);
            if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                abort(403);
            }

            DB::beginTransaction();
            try {

                $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
                if(!$registerPhase instanceof RegistroFaseUsuario) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código de registro fase no se encuentra en el sistema ']);
                }
                $userEntity = Usuario::getUserByEntity($registerPhase->codigo_usuario);

                if(!$userEntity instanceof Usuario){
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'Entidad no asociada']);
                }

                // Insert Detail Voucher
                $detailVoucher = new DetalleVoucher;
                $detailVoucher->codigo_usuario =  $userEntity->owner_id;
                $detailVoucher->codigo_estado = Estado::getState('active');
                $detailVoucher->codigo_voucher = 'V20180213-1';
                $detailVoucher->valor_detalle_voucher = floatval($request->llaves_acceso);
                $detailVoucher->saldo_detalle_voucher = floatval($request->llaves_acceso);
                $detailVoucher->fecha_detalle_voucher = date('Y-m-d');

                $detailVoucher->save();

                // Prepare response
                $response = ResultadoEvaluation::buildResultEvaluation(RegistroFaseUsuario::getRegisterPhase($registerPhase->codigo_registro_fase_usuario));
                $response->success = true;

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
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $detalleVoucher = DetalleVoucher::getVoucherDetailInstitution($id);

        return view('marketplace.voucher.detail', compact('detalleVoucher'));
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
