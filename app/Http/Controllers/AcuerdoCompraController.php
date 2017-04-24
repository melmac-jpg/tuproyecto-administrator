<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use TuProyecto;

use DB, Lang, Log, Auth, App;

use App\Models\Core\AcuerdoCompra, App\Models\Core\ActividadAcuerdo, App\Models\Core\EntregableAcuerdo, App\Models\Core\UsuarioAcuerdo, App\Models\Core\Estado;

use App\Models\Seguridad\Usuario;

class AcuerdoCompraController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        return view('marketplace.main');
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
        list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($id);
        if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
            abort(403);
        }

        $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
        if(!$purchaseAgreement instanceof AcuerdoCompra) {
            abort(404);
        }

        if ($request->ajax()) {
            return response()->json(AcuerdoCompra::buildPurchaseAgreement(AcuerdoCompra::getPurchaseAgreement($purchaseAgreement->codigo_acuerdo_compra)));
        }
        return view('marketplace.main');
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        return view('marketplace.main');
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
                list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($id);
                if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
                }

                $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
                if(!$purchaseAgreement instanceof AcuerdoCompra) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
                }

				// State send review
				if($request->has('codigo_estado')){
					$purchaseAgreement->codigo_estado = $request->codigo_estado;
					$purchaseAgreement->save();

                	$purchaseAgreement->alcance_acuerdo_compra 		= $request->input('alcance_acuerdo_compra');
					$purchaseAgreement->resultados_acuerdo_compra 	= $request->input('resultados_acuerdo_compra');
					$purchaseAgreement->save();

					$message = 'Se ha modificado satisfactoriamente la descripción';

				}else{
					// Set state
	                $purchaseAgreement->codigo_estado = Estado::getState('confirmed');
					$purchaseAgreement->save();

					$message = 'Cambiando estado';
				}

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => $message, 'codigo_estado' => $purchaseAgreement->codigo_estado]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Cambio de estado acuerdo compra', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de cambiar el estado del acuerdo']);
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

    /**
     * Export pdf the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function exportar($id)
    {
        // Decrypt src-params
        list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($id);
        if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
            abort(403);
        }

        $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
        if(!$purchaseAgreement instanceof AcuerdoCompra) {
            abort(404);
        }

        $dataAgreement = AcuerdoCompra::buildPurchaseAgreement(AcuerdoCompra::getPurchaseAgreement($purchaseAgreement->codigo_acuerdo_compra));
        $data = [];
        $data['data'] = $dataAgreement;
        $data['title'] = "ACUERDO DE NEGOCIACIÓN ENTRE EL EMPRESARIO Y EL ASESOR";
        $data['type'] = 'PDF';

        // Export pdf
        $pdf = App::make('dompdf.wrapper');
        // $pdf->setPaper('letter', 'landscape');
        $pdf->loadHTML(view('reports.marketplace.innpulsa.acuerdocompra', $data)->render());
        return $pdf->stream(sprintf('%s.pdf', 'Acuerdo de negociación'));
    }
}
