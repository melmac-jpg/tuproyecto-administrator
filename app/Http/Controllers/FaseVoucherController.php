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
use DB, Lang, App, Log, View, Auth, Datatables, TuProyecto, stdClass;

// use App\Models\Core\DetalleVoucher, , , App\Models\Core\ResultadoEvaluation, App\Models\Core\Compra;
use App\Models\Core\CategoriaProducto,
    App\Models\Core\RegistroFaseUsuario,
    App\Models\Core\RecomProductoEval,
    App\Models\Core\Estado,
    App\Models\Core\Entidad,
    App\Models\Core\ConvocatoriaMentoria,
    App\Models\Seguridad\Usuario;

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
            'cpi.codigo_categoria_producto',
            'nombre_categoria_producto',
            'rpe.codigo_categoria_producto as categoria_producto'
        );
        $query->join('core.categoria_producto_insti as cpi', 'cpi.codigo_categoria_producto', '=', 'categoria_producto.codigo_categoria_producto');
        $query->leftJoin('core.recom_producto_eval as rpe', 'rpe.codigo_categoria_producto', '=', 'cpi.codigo_categoria_producto');
        $query->where('cpi.codigo_institucion', 61);
        $query->where('cpi.codigo_estado',  8);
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

	    list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);

        if (is_numeric($request->codigo_categoria_producto) || is_null($request->codigo_categoria_producto)) {
            $codigo_categoria_producto = array($request->codigo_categoria_producto);
        } elseif (is_array($request->codigo_categoria_producto)) {
            $codigo_categoria_producto = $request->codigo_categoria_producto;
        } else {
            return response()->json(['success' => false, 'errors' => 'Intentalo nuevamente o contacta al admin.']);
        }

        DB::beginTransaction();
        try {
                $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
                if(!$registerPhase instanceof RegistroFaseUsuario) {
                    abort(404);
                }

                $categories = $this->getCategories();

				RecomProductoEval::where('codigo_registro_fase_usuario', $registerPhase->codigo_registro_fase_usuario)->delete();

				foreach ($categories as $item) {

                    foreach ($codigo_categoria_producto as $cat_item) {

                        if($cat_item == $item->codigo_categoria_producto){
							$recom = new RecomProductoEval;
							$recom->codigo_registro_fase_usuario = $registerPhase->codigo_registro_fase_usuario;
							$recom->codigo_estado = Estado::getState('active');
							$recom->codigo_categoria_producto = (int) $cat_item;
							$recom->save();
						}
					}
				}

                $response = new stdClass;
				$response->success = true;
                $response->message = 'Vouchers actualizados con éxito.';

				// Commit Transaction
				DB::commit();
				return response()->json($response);
            } catch (\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'Actualizacion vouchers', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => 'Ocurrió un error al momento de al actualizar vouchers']);
			}
    }

    /**
     * obtener caterogiras de Rutan
     *
     * @param  int  $id
     * @return CategoriaProducto
     */
    private function getCategories()
    {
        $query = CategoriaProducto::select(
            'categoria_producto_insti.codigo_categoria_producto',
            'nombre_categoria_producto'
        );
        $query->join('core.categoria_producto_insti', 'categoria_producto_insti.codigo_categoria_producto', '=', 'categoria_producto.codigo_categoria_producto');
        $query->where('codigo_institucion', 61);
        $query->where('codigo_estado',  8);
        return $query->get();
    }

	/**
	 * obtener procesos de mentorias
	 * @param  \Illuminate\Http\Request  $request
	 * @return \Illuminate\Http\Response
	 */
	public static function getMentorignsPhase(Request $request)
    {

		if ($request->ajax()) {

            list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);
            $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
            if(!$registerPhase instanceof RegistroFaseUsuario) {
                abort(404);
            }

            $user = Usuario::find($registerPhase->codigo_usuario);
			if(!$user instanceof Usuario) {
				abort(404);
			}

			$entity = Entidad::getEntityUrl($user->nickname_usuario);
			if(!$entity instanceof Entidad) {
				abort(404);
			}

			// $user = Usuario::find($entity->seg_codigo_usuario);
			// if(!$user instanceof Usuario) {
			// 	abort(404);
			// }

			$query = ConvocatoriaMentoria::select(
													'convocatoria_mentoria.codigo_usuario',
													'convocatoria_mentoria.seg_codigo_usuario',
													'convocatoria_mentoria.codigo_asesoria',
													'fase.nombre_fase',
													'asesoria_institucion.codigo_estado',
                                                    'mentoria.codigo_mentoria',
                                                    'mentoria.codigo_estado as estado_sesion'
												)
											->where('convocatoria_mentoria.codigo_convocatoria', 634)
											->join('core.fase', 'fase.codigo_fase', '=', 'convocatoria_mentoria.codigo_fase')
											->join('aprende.asesoria_institucion', 'asesoria_institucion.codigo_asesoria', '=', 'convocatoria_mentoria.codigo_asesoria')
                                            ->leftJoin('aprende.mentoria', 'mentoria.codigo_asesoria', '=', 'convocatoria_mentoria.codigo_asesoria')
											->where('convocatoria_mentoria.codigo_usuario', $entity->codigo_usuario)
											->orderBy('codigo_convocatoria_mentoria', 'desc')
											->get();

			return Datatables::of($query)
				->addColumn('nombre_mentor', function ($data) {
					return $data->mentor->nombre_usuario . ' ' . $data->mentor->persona->primer_apellido_persona;
				})
				->addColumn('correo_mentor', function ($data) {
					return $data->mentor->correo_electronico;
				})
				->make(true);
		}
	}

}
