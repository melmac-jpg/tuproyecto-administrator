<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use TuProyecto;

use DB, Lang, Log, Auth, SendEmail;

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

				// get purchase agreement for validation
                $purchaseAgreement = AcuerdoCompra::getPurchaseAgreement($codigo_acuerdo_compra);
                if(!$purchaseAgreement instanceof AcuerdoCompra) {
                    DB::rollback();
                    return response()->json(['success' => false, 'errors' => 'El código del acuerdo compra no se encuentra en el sistema ']);
                }

                // Fill agreement
				$purchaseAgreement->fill($request->all());
				$message = 'Se ha modificado satisfactoriamente el acuerdo';

				// Prepare email
				$data = [];
				$data['_template'] = 'emails.program.notification';
				$data['_inst'] = session('institution')->codigo_institucion;

				// Valid actions
				if($request->has('action')) {
					switch ($request->action) {
						case 'required-return-to-review':
							$purchaseAgreement->codigo_estado = Estado::getState('correction');
						break;

						case 'return-to-review':
							$purchaseAgreement->codigo_estado = Estado::getState('progress');
							$message = 'El acuerdo se ha enviado a revisón correctamente.';

							// Send mail
							$data['_subject'] = 'Devolución de acuerdo de negociación';
							$data['_url_action']  = sprintf("/%s/%s/%s", 'marketplace/ventas/acuerdo', $id, 'edit');
							$data['_to'] = $purchaseAgreement->correo_vendedor;
	                        $data['_to_name'] = ucwords(strtolower($purchaseAgreement->nombre_vendedor));
							$data['comment'] = trans('program.mail.body.agreement.restore');
							$data['label_action'] = 'Ver acuerdo de negociación';

							SendEmail::notification($data);
						break;

						case 'confirmed':
							$purchaseAgreement->codigo_estado = Estado::getState('confirmed');
							$purchaseAgreement->fecha_acuerdo_aprobacion_compra = date('Y-m-d H:m:s');
							$purchaseAgreement->codigo_usuario = Auth::user()->codigo_usuario;
							$message = 'El acuerdo fue aprobado correctamente.';

							// Prepare file
					        $filename = "acuerdo_de_negociacion_$purchaseAgreement->codigo_acuerdo_compra.pdf";
					        $filepath = "temp/$filename";

					        // File
        					$pdf = $purchaseAgreement->pdf();
        					$file = Storage::put($filepath, $pdf->output());

        					// File valid
        					if(!Storage::has($filepath)) {
        						throw new \Exception("Error recuperando PDF acuedo de acuerdo de negociacion Acuerdo($purchaseAgreement->codigo_acuerdo_compra) File($filepath).");
        					}

							// Send mail
							$data['_subject'] = 'Aprobación de acuerdo de negociación';
							$data['_url_action']  = sprintf("/%s/%s", 'marketplace/compras/acuerdo', $id);

							$data['_to'] = $purchaseAgreement->correo_vendedor;
							$data['_to_name'] = ucwords(strtolower($purchaseAgreement->nombre_vendedor));
							$data['to_copy'] = $purchaseAgreement->correo_comprador;
							$data['to_copy_name'] = ucwords(strtolower($purchaseAgreement->nombre_comprador));
	                        $data['comment'] = trans('program.mail.body.agreement.confirm', ['institution' => session('institution')->nombre_institucion]);
	                        $data['_attach'] = [
								sprintf('http://%s/%s', config('filesystems.disks.s3.bucket'), $filepath) => $filename
							];
							SendEmail::notification($data);
						break;
					}
				}

				// Save agreement
				$purchaseAgreement->save();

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

        $purchaseAgreement = AcuerdoCompra::getPurchaseAgreement($codigo_acuerdo_compra);
        if(!$purchaseAgreement instanceof AcuerdoCompra) {
            abort(404);
        }
// dd($purchaseAgreement);
		// File
		$pdf = $purchaseAgreement->pdf();
		return $pdf->stream(sprintf('%s.pdf', 'Acuerdo de negociación'));
    }
}
