<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use DB, Log, TuProyecto;
use App\Http\Controllers\Controller;
use App\Models\Core\EntregableAcuerdo, App\Models\Core\AcuerdoCompra, App\Models\Core\Estado;

class EntregableAcuerdoController extends Controller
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
			$ent_agreement = $request->all();
			DB::beginTransaction();
            try {
                // Decrypt src-params
                list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($ent_agreement['codigo_acuerdo_compra']);
                if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
                }

                $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
                if(!$purchaseAgreement instanceof AcuerdoCompra) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
                }

				// Insert Deliverable Agreement
				$deliverableAgreement = new EntregableAcuerdo();
				$deliverableAgreement->codigo_acuerdo_compra     = $purchaseAgreement->codigo_acuerdo_compra;
				$deliverableAgreement->codigo_estado             = Estado::getState('active');
				$deliverableAgreement->descripcion_entregable    = $ent_agreement['descripcion_entregable'];
				$deliverableAgreement->save();

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se ha creado satisfactoriamente el entregable', 'codigo_entregable_acuerdo' => $deliverableAgreement->codigo_entregable_acuerdo]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Nueva actividad acuerdo', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de crear un entregable de acuerdo']);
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
			$entregablecuerdo = EntregableAcuerdo::find($id);
			if(!$entregablecuerdo instanceof EntregableAcuerdo){
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			$data = $request->all();
			if ($entregablecuerdo->isValid($data)) {
				DB::beginTransaction();
	            try {
					$entregablecuerdo->fill($data)->save();

					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'Entregable editado correctamente.']);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'Edición cambio de entregable acuerdo', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de editar el entregable']);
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
