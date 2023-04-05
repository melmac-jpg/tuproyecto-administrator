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
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,marketplace/transacciones/acuerdo');
        $this->middleware('ability:admin|super-admin,create,marketplace/transacciones/acuerdo', ['only' => ['create', 'store']]);
        $this->middleware('ability:admin|super-admin,edit,marketplace/transacciones/acuerdo', ['only' => ['edit', 'update']]);
        $this->middleware('ability:admin|super-admin,remove,marketplace/transacciones/acuerdo', ['only' => ['destroy']]);
    }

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
			$data = $request->all();

			if(!$request->has('codigo_acuerdo_compra')) {
				return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra es requerido.']);
			}

            // Decrypt src-params
            list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($request->codigo_acuerdo_compra);
            if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
                DB::rollback();
                return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número.']);
            }

            $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
            if(!$purchaseAgreement instanceof AcuerdoCompra) {
                DB::rollback();
                return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema.']);
            }

			DB::beginTransaction();
            try {
				// Insert Deliverable Agreement
				$deliverableAgreement = new EntregableAcuerdo();
				$deliverableAgreement->codigo_acuerdo_compra = $purchaseAgreement->codigo_acuerdo_compra;
				$deliverableAgreement->codigo_estado = Estado::getState('active');
				$deliverableAgreement->fill($data);
				$deliverableAgreement->save();

				// update state agreement
				$purchaseAgreement->codigo_estado = Estado::getState('correction');
				$purchaseAgreement->save();

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se ha creado satisfactoriamente el entregable', 'codigo_estado_acuerdo' => $purchaseAgreement->codigo_estado]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Nueva actividad acuerdo', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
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
			$data = $request->all();

			if(!$request->has('codigo_acuerdo_compra') || !is_numeric($request->codigo_acuerdo_compra)) {
				return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
			}

			$purchaseAgreement = AcuerdoCompra::find($request->codigo_acuerdo_compra);
			if(!$purchaseAgreement instanceof AcuerdoCompra) {
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			$entregablecuerdo = EntregableAcuerdo::find($id);
			if(!$entregablecuerdo instanceof EntregableAcuerdo){
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			if ($entregablecuerdo->isValid($data)) {
				DB::beginTransaction();
	            try {
					$entregablecuerdo->fill($data);
					$entregablecuerdo->save();

					// update state agreement
					$purchaseAgreement->codigo_estado = Estado::getState('correction');
					$purchaseAgreement->save();

					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'Entregable editado correctamente.', 'codigo_estado_acuerdo' => $purchaseAgreement->codigo_estado]);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'Edición cambio de entregable acuerdo', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => trans('app.exception')]);
				}
			}
			return response()->json(['success' => false, 'errors' => $actividadacuerdo->errors]);
		}
		abort(404);
    }

	/**
     * Remove the specified resource from storage.
     *
	 * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy(Request $request, $id)
    {
		$entregablecuerdo = EntregableAcuerdo::find($id);
		if(!$entregablecuerdo instanceof EntregableAcuerdo){
			return response()->json(['success' => false, 'errors' => 'El código del entregable no se encuentra.']);
		}

		$purchaseAgreement = AcuerdoCompra::find($entregablecuerdo->codigo_acuerdo_compra);
		if(!$purchaseAgreement instanceof AcuerdoCompra) {
			return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra.']);
		}

		DB::beginTransaction();
        try {

			// Update state entregable
			$entregablecuerdo->codigo_estado = Estado::getState('removed');
			$entregablecuerdo->save();

			// Update state agreement
			$purchaseAgreement->codigo_estado = Estado::getState('correction');
			$purchaseAgreement->save();

			// Commit Transaction
			DB::commit();
			return response()->json(['success' => true, 'message' => 'Entregable eliminado satisfactoriamente.', 'codigo_estado_acuerdo' => $purchaseAgreement->codigo_estado]);

		}catch(\Exception $e){
			DB::rollback();
			Log::error(sprintf('%s:%s', 'Elimiando item entregable acuerdo', $e->getMessage()));
			return response()->json(['success' => false, 'errors' => trans('app.exception')]);
		}
    }

    
	/**
	 * Update the specified resource in storage.
	 * aprobar entregables, Rutan
	 * @param  \Illuminate\Http\Request  $request
	 * @param  int  $id
	 * @return \Illuminate\Http\Response
	 */
	public function updateDeliverables(Request $request)
    {
        if ($request->ajax()) {
            DB::beginTransaction();
            try {
                /**
                 * cambiamos el estado del entregable para indiar que fue aprobado
                 */
                if (isset($request->entregables)) {

                    foreach ($request->entregables as $entregable) {

                        $acuerdo_entregable = EntregableAcuerdo::find($entregable);
                        $acuerdo_entregable->codigo_estado =  Estado::getState('confirmed');
                        $acuerdo_entregable->save();
                    }
                }


                //permite llevar fecha creacion entregable, aceptación/aprobacion entregables
			    $purchaseAgreement = AcuerdoCompra::find($request->codigo_acuerdo_compra);
                if (!$purchaseAgreement instanceof AcuerdoCompra) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código del entregable no se encuentra']);

                }

                $purchaseAgreement->codigo_estado = Estado::getState('confirmed');
                $purchaseAgreement->fecha_acuerdo_aprobacion_compra = date('Y-m-d');
                $purchaseAgreement->seg_codigo_usuario = \Auth::user()->codigo_usuario;
                $purchaseAgreement->save();
                
                $message = 'Entregables aprobados correctamente';

                // Send mail to mentor
                // $data['_subject'] = 'Aprobación de entregables';
                // $data['_url_action'] = sprintf("/%s/%s", 'marketplace/compras/acuerdo', $id);
                // $data['_to'] = $purchaseAgreement->correo_vendedor;
                // $data['to_copy'] = $purchaseAgreement->correo_comprador;
                // $data['comment'] = trans('program.mail.body.agreement.confirm', ['institution' => session('institution')->nombre_institucion]);
                // $data['_attach'] = [$fileurl => $filename];
                // SendEmail::notification($data);

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => $message, 'codigo_estado' => $purchaseAgreement->codigo_estado]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'AcuerdoCompraController:update', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => trans('app.exception')]);
            }
        }
        abort(404);
    }
  
}
