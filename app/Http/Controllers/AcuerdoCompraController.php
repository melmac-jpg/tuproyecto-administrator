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
					// if($request->has('actividad_acuerdo')){
					// 	// Purchase agreement
					// 	$purchaseAgreement->alcance_acuerdo_compra 		= $request->input('alcance_acuerdo_compra');
					// 	$purchaseAgreement->resultados_acuerdo_compra 	= $request->input('resultados_acuerdo_compra');
					// 	$purchaseAgreement->save();
					//
					// 	$activities = collect($request->input('actividad_acuerdo'));
					// 	$arActivities = $activities->pluck('codigo_actividad_acuerdo');
					// 	foreach ($activities as $act_agreement) {
					// 		if(!isset($act_agreement['codigo_actividad_acuerdo'])) {
					// 			// Insert Activity Agreement
					// 			$activityAgreement = new ActividadAcuerdo();
					// 			$activityAgreement->codigo_acuerdo_compra            = $purchaseAgreement->codigo_acuerdo_compra;
					// 			$activityAgreement->codigo_estado                    = Estado::getState('active');
					// 			$activityAgreement->desc_actividad_acuerdo           = $act_agreement['desc_actividad_acuerdo'];
					// 			$activityAgreement->sesiones_presencial              = $act_agreement['sesiones_presencial'];
					// 			$activityAgreement->sesiones_virtual                 = $act_agreement['sesiones_virtual'];
					// 			$activityAgreement->resp_comprador_actividad         = $act_agreement['resp_actividad_acuerdo'] == 'resp_comprador_actividad' ? true : false;
					// 			$activityAgreement->resp_proveedor_actividad         = $act_agreement['resp_actividad_acuerdo'] == 'resp_proveedor_actividad' ? true : false;
					// 			$activityAgreement->fecha_inicial_actividad_acuerdo  = $act_agreement['fecha_inicial_actividad_acuerdo'];
					// 			$activityAgreement->fecha_final_actividad_acuerdo    = $act_agreement['fecha_final_actividad_acuerdo'];
					// 			$activityAgreement->save();
					//
					// 			$arActivities[] = $activityAgreement->codigo_actividad_acuerdo;
					// 		}
					// 	}
					// 	$filteredAct = $arActivities->filter(function ($item) { return $item != NULL; });
					// 	// Set removed activity
					// 	ActividadAcuerdo::whereNotIn('codigo_actividad_acuerdo', $filteredAct->all())->where('codigo_acuerdo_compra', $purchaseAgreement->codigo_acuerdo_compra )
					// 	->update(['codigo_estado' => Estado::getState('removed')]);
					//
					// 	// User agreement
					// 	$users = collect($request->input('asesor_acuerdo'));
					// 	$arUsers = $users->pluck('codigo_usuario_acuerdo');
					// 	foreach ($users as $user_agreement) {
					//
					// 		if(!isset($user_agreement['codigo_usuario_acuerdo'])){
					// 			// Insert User Agreement
					// 			$userAgreement = new UsuarioAcuerdo();
					// 			$userAgreement->codigo_acuerdo_compra    = $purchaseAgreement->codigo_acuerdo_compra;
					// 			$userAgreement->codigo_estado            = Estado::getState('active');
					// 			$userAgreement->fill($user_agreement)->save();
					//
					// 			$arUsers[] = $userAgreement->codigo_usuario_acuerdo;
					// 		}
					// 	}
					//
					// 	$filteredUser = $arUsers->filter(function ($item) { return $item != NULL; });
					// 	// Set removed users
					// 	UsuarioAcuerdo::whereNotIn('codigo_usuario_acuerdo', $filteredUser->all())->where('codigo_acuerdo_compra', $purchaseAgreement->codigo_acuerdo_compra )
					// 	->update(['codigo_estado' => Estado::getState('removed')]);
					//
					// 	// Deliverable agreement
					// 	$deliverables = collect($request->input('entregable_acuerdo'));
					// 	$ardeliverables = $deliverables->pluck('codigo_entregable_acuerdo');
					// 	foreach ($deliverables as $deliverable_agreement) {
					// 		if(!isset($deliverable_agreement['codigo_entregable_acuerdo'])){
					// 			// Insert Deliverable Agreement
					// 			$deliverableAgreement = new EntregableAcuerdo();
					// 			$deliverableAgreement->codigo_acuerdo_compra     = $purchaseAgreement->codigo_acuerdo_compra;
					// 			$deliverableAgreement->codigo_estado             = Estado::getState('active');
					// 			$deliverableAgreement->fill($deliverable_agreement)->save();
					//
					// 			$ardeliverables[] = $deliverableAgreement->codigo_entregable_acuerdo;
					// 		}
					// 	}
					//
					// 	$filteredDeliverable = $ardeliverables->filter(function ($item) { return $item != NULL; });
					// 	// Set removed users
					// 	EntregableAcuerdo::whereNotIn('codigo_entregable_acuerdo', $filteredDeliverable->all())->where('codigo_acuerdo_compra', $purchaseAgreement->codigo_acuerdo_compra )
					// 	->update(['codigo_estado' => Estado::getState('removed')]);
					// }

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
        $data['title'] = $dataAgreement->nombre_producto;
        $data['type'] = 'PDF';

        // Export pdf
        $pdf = App::make('dompdf.wrapper');
        $pdf->setPaper('letter', 'landscape');
        $pdf->loadHTML(view('reports.marketplace.innpulsa.acuerdocompra', $data)->render());
        return $pdf->stream(sprintf('%s.pdf', 'Acuerdo Compra'));
    }
}
