<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use TuProyecto;

use DB, Lang, Log, Auth, App, SendEmail;

use App\Models\Core\AcuerdoCompra, App\Models\Core\ActividadAcuerdo, App\Models\Core\EntregableAcuerdo, App\Models\Core\UsuarioAcuerdo, App\Models\Core\Estado;

use App\Models\Seguridad\Usuario;

class AcuerdoCompraController extends Controller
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
	    $this->middleware('ability:admin|super-admin,export,marketplace/transacciones/acuerdo', ['only' => ['exportar']]);
	}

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

				// get all data purchase agreement
                $purchaseAgreementCode = AcuerdoCompra::getPurchaseAgreement($codigo_acuerdo_compra);

				// get purchase agreement for validation
                $purchaseAgreement = AcuerdoCompra::find($codigo_acuerdo_compra);
                if(!$purchaseAgreement instanceof AcuerdoCompra) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
                }

				// State send review
				if($request->has('codigo_estado')) {
					$purchaseAgreement->codigo_estado = $request->codigo_estado;

                    if($request->has('alcance_acuerdo_compra')) {
						$purchaseAgreement->alcance_acuerdo_compra 		= $request->alcance_acuerdo_compra;
						$purchaseAgreement->resultados_acuerdo_compra 	= $request->resultados_acuerdo_compra;
						$message = 'Se ha modificado satisfactoriamente la descripción';
					}else{
						$message = 'El acuerdo se ha enviado a revisón correctamente';

						// data for email
						$data = [];
                        $data['_subject'] 	  = 'Devolución de acuerdo';
						$data['comment'] 	  = trans('program.mail.body.agreement.restore');
                        $data['_to'] 		  = $purchaseAgreementCode->correo_vendedor;
                        $data['_to_name'] 	  = ucwords(strtolower($purchaseAgreementCode->nombre_vendedor));
					}

					$purchaseAgreement->save();
				}else{

					// Set state
	                $purchaseAgreement->codigo_estado = Estado::getState('confirmed');
					$purchaseAgreement->fecha_acuerdo_aprobacion_compra = date('Y-m-d H:m:s');
					$purchaseAgreement->save();
					$message = 'Cambiando estado';

					// data for email
					$data = [];
                    $data['_subject'] 		= 'Aprobación de acuerdo';
					$data['comment'] 		= trans('program.mail.body.agreement.confirm');
                    $data['_to'] 			= $purchaseAgreementCode->correo_vendedor;
                    $data['_to_name'] 		= ucwords(strtolower($purchaseAgreementCode->nombre_vendedor));
					$data['to_copy'] 		= $purchaseAgreementCode->correo_comprador;
                    $data['to_copy_name'] 	= ucwords(strtolower($purchaseAgreementCode->nombre_comprador));
				}

				if(!empty($data)){
					// data for email
					$data['_template']    = 'emails.program.notification';
					$data['_inst'] 	      = session('institution')->codigo_institucion;
					$data['_url_action']  = sprintf("/%s/%s/%s", 'marketplace/ventas/acuerdo',TuProyecto::encryptSrcParams([$purchaseAgreement->codigo_acuerdo_compra]),'edit');
					$data['label_action'] = 'Ver acuerdo de negociación';

					SendEmail::notification($data);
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
