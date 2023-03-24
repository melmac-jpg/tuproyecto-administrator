<?php

namespace App\Http\Controllers;

// use App\Models\Core\AcuerdoCompra;
// use App\Models\Core\Persona;
// use App\Models\Core\Producto;
// use App\Models\Core\Voucher;
use Illuminate\Http\Request;
use App\Http\Requests;
use App\Http\Controllers\Controller;

// use TuProyecto;
use DB, Lang, App, Log, View, Auth, Datatables;

// use App\Models\Core\DetalleVoucher, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\ResultadoEvaluation, App\Models\Core\Compra;
// use App\Models\Seguridad\Usuario;
use App\Models\Core\CategoriaProducto;

class FaseVoucherController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $query = CategoriaProducto::select(
            'categoria_producto_insti.codigo_categoria_producto',
            'nombre_categoria_producto'
        );
        $query->join('core.categoria_producto_insti', 'categoria_producto_insti.codigo_categoria_producto', '=', 'categoria_producto.codigo_categoria_producto');
        $query->where('codigo_institucion', 61);
        $query->where('codigo_estado',  8);
        $query = $query->get();
        return Datatables::of($query)
        // ->addColumn('nombre_mentor', function ($data) {
        //     return $data->mentor->nombre_usuario . ' ' . $data->mentor->persona->primer_apellido_persona;
        // })
        // ->addColumn('correo_mentor', function ($data) {
        //     return $data->mentor->correo_electronico;
        // })
        ->make(true);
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
    public function show($id)
    {//dd('show', $id);

        return view('program.assignmentvoucher');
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

        DB::beginTransaction();
        try {

            // Codigo_voucher => codigo_detalle_voucher ( ONLY IN THIS CASE )

            $code_voucher = $request->codigo_voucher;
            $code_purchase = $request->purchase;

            $purchase = Compra::find($code_purchase);
            $agreement = AcuerdoCompra::where('codigo_compra', $code_purchase)->first();
            $detailVoucher = DetalleVoucher::find($code_voucher);

            if (!$purchase instanceof Compra) {
            abort(404);
            return response()->json(['success' => false, 'message' => "Compra no encontrada - ( Codigo Compra ) {$code_purchase}"]);
            }

            if (!$detailVoucher instanceof DetalleVoucher) {
            abort(404);
            return response()->json(['success' => false, 'message' => "Detalle voucher no encontrado - ( Codigo detalle voucher ) {$code_voucher}"]);
            }

            if ($agreement instanceof AcuerdoCompra) {
            $agreement->codigo_estado = Estado::getState('inactive');
            $agreement->save();
            }

            $detailVoucher->saldo_detalle_voucher += $purchase->valor_total_compra;
            $detailVoucher->save();

            $purchase->codigo_estado = Estado::getState('removed');
            $purchase->save();

            Voucher::sendEmailCancelTransaction($purchase->codigo_producto, $code_purchase, $purchase->seg_codigo_usuario, number_format($purchase->valor_total_compra));

            activity()
            ->performedOn(Auth::user())
            ->withProperties([
                'attributes' => [
                'user' => Auth::user()->nombre_usuario,
                'user_id' => Auth::user()->codigo_usuario,
                'purchase' => $code_purchase,
                ]
            ])
            ->log('activitylog.voucher');

            DB::commit();
            return response()->json(['success' => true, 'message' => 'Transaccion cancelada correctamente']);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error(sprintf('%s:%s', 'VoucherController:update', $e->getMessage()));
            return response()->json(['success' => false, 'errors' => trans('app.exception')]);
        }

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
