<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use DB, Log, TuProyecto;
use App\Http\Controllers\Controller;
use App\Models\Core\ActividadAcuerdo, App\Models\Core\AcuerdoCompra, App\Models\Core\Estado;

class ActividadAcuerdoController extends Controller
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
		if($request->ajax()){
			$act_agreement = $request->all();
			DB::beginTransaction();
            try {
                // Decrypt src-params
                list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($act_agreement['codigo_acuerdo_compra']);
                if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
                }

                $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
                if(!$purchaseAgreement instanceof AcuerdoCompra) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
                }

				// Insert Activity Agreement
				$activityAgreement = new ActividadAcuerdo();
				$activityAgreement->codigo_acuerdo_compra            = $purchaseAgreement->codigo_acuerdo_compra;
				$activityAgreement->codigo_estado                    = Estado::getState('active');
				$activityAgreement->resp_comprador_actividad         = $act_agreement['resp_actividad_acuerdo'] == 'resp_comprador_actividad' ? true : false;
				$activityAgreement->resp_proveedor_actividad         = $act_agreement['resp_actividad_acuerdo'] == 'resp_proveedor_actividad' ? true : false;

                $activityAgreement->fill($act_agreement)->save();

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se ha creado satisfactoriamente la actividad', 'codigo_actividad_acuerdo' => $activityAgreement->codigo_actividad_acuerdo]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Nueva actividad acuerdo', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de crear una actividad de acuerdo']);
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
		if($request->ajax()){
			$actividadacuerdo = ActividadAcuerdo::find($id);
			if(!$actividadacuerdo instanceof ActividadAcuerdo){
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			$data = $request->all();
			if ($actividadacuerdo->isValid($data)) {
				DB::beginTransaction();
	            try {

					if( !empty($data['resp_actividad_acuerdo']) ){

						if($data['resp_actividad_acuerdo'] == 'resp_comprador_actividad'){
							$data['resp_comprador_actividad'] = true;
							$data['resp_proveedor_actividad'] = false;
						}

						if($data['resp_actividad_acuerdo'] == 'resp_proveedor_actividad'){
							$data['resp_comprador_actividad'] = false;
							$data['resp_proveedor_actividad'] = true;
						}
					}

					$actividadacuerdo->fill($data)->save();
					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'Actividad editada correctamente.']);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'Edición cambio de actividad acuerdo', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de editar la actividad']);
				}
			}
			return response()->json(['success' => false, 'errors' => $actividadacuerdo->errors]);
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
