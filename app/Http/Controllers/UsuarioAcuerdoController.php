<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use DB, Log, TuProyecto;
use App\Http\Controllers\Controller;
use App\Models\Core\UsuarioAcuerdo, App\Models\Core\AcuerdoCompra, App\Models\Core\Estado;

class UsuarioAcuerdoController extends Controller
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
			$user_agreement = $request->all();
			// Decrypt src-params
			list($codigo_acuerdo_compra) = TuProyecto::decryptSrcParams($user_agreement['codigo_acuerdo_compra']);
			if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
				DB::rollback();
				return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
			}

			$purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
			if(!$purchaseAgreement instanceof AcuerdoCompra) {
				DB::rollback();
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			DB::beginTransaction();
            try {
				// Insert User Agreement
				$userAgreement = new UsuarioAcuerdo();
				$userAgreement->codigo_acuerdo_compra    = $purchaseAgreement->codigo_acuerdo_compra;
				$userAgreement->codigo_estado            = Estado::getState('active');
				$userAgreement->fill($user_agreement)->save();

				// update state agreement
				$purchaseAgreement->codigo_estado = Estado::getState('correction');
				$purchaseAgreement->save();

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se ha creado satisfactoriamente el asesor', 'codigo_usuario_acuerdo' => $userAgreement->codigo_usuario_acuerdo, 'codigo_acuerdo_compra' => $purchaseAgreement->codigo_acuerdo_compra, 'codigo_estado_compra' => $purchaseAgreement->codigo_estado]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Nueva actividad acuerdo', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de crear un asesor de acuerdo']);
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

			$codigo_acuerdo_compra = $data['codigo_acuerdo_compra'];
			if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
				DB::rollback();
				return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
			}

			$purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
			if(!$purchaseAgreement instanceof AcuerdoCompra) {
				DB::rollback();
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			$usuarioacuerdo = UsuarioAcuerdo::find($id);
			if(!$usuarioacuerdo instanceof UsuarioAcuerdo){
				return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
			}

			if ($usuarioacuerdo->isValid($data)) {
				DB::beginTransaction();
	            try {

					$usuarioacuerdo->fill($data)->save();

					// update state agreement
					$purchaseAgreement->codigo_estado = Estado::getState('correction');
					$purchaseAgreement->save();

					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'Usuario editado correctamente.', 'codigo_usuario_acuerdo' => $usuarioacuerdo->codigo_usuario_acuerdo, 'codigo_acuerdo_compra' => $purchaseAgreement->codigo_acuerdo_compra, 'codigo_estado_compra' => $purchaseAgreement->codigo_estado]);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'Edición cambio de usuario acuerdo', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de editar el usuario']);
				}
			}
			return response()->json(['success' => false, 'errors' => $usuarioacuerdo->errors]);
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
		$codigo_acuerdo_compra = $request->codigo_acuerdo_compra;
		if(!$codigo_acuerdo_compra || !is_numeric($codigo_acuerdo_compra)) {
			DB::rollback();
			return response()->json(['success' => false, 'errors' => 'El código de acuerdo compra no es un número ']);
		}

		$purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
		if(!$purchaseAgreement instanceof AcuerdoCompra) {
			DB::rollback();
			return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
		}

		if(!$id || !is_numeric($id)) {
			DB::rollback();
			return response()->json(['success' => false, 'errors' => 'El código del asesor no es un número ']);
		}

		$usuarioacuerdo = UsuarioAcuerdo::find($id);
		if(!$usuarioacuerdo instanceof UsuarioAcuerdo){
			return response()->json(['success' => false, 'errors' => 'El código del asesor no se encuentra en el sistema ']);
		}

		// update state advisor
		$usuarioacuerdo->codigo_estado = Estado::getState('removed');
		$usuarioacuerdo->save();

		// update state agreement
		$purchaseAgreement->codigo_estado = Estado::getState('correction');
		$purchaseAgreement->save();

		return response()->json(['success' => true, 'message' => 'Asesor eliminado satisfactoriamente.', 'codigo_usuario_acuerdo' => $usuarioacuerdo->codigo_usuario_acuerdo, 'codigo_acuerdo_compra' => $purchaseAgreement->codigo_acuerdo_compra, 'codigo_estado_compra' => $purchaseAgreement->codigo_estado]);
    }
}
