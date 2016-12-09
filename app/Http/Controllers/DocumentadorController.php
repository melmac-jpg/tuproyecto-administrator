<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log;
use App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\CategoriaProducto, App\Models\Core\RecomProductoEval;
 
class DocumentadorController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return view('program.main');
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
        list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($id);
        if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
            abort(403);
        }

        $register = RegistroFaseUsuario::getRegisterPhase($codigo_registro_fase_usuario);
        if(!$register instanceof RegistroFaseUsuario) {
            abort(404);
        }

        if ($request->ajax()) {
            $response = RegistroFaseUsuario::buildParticipant($register);
            return response()->json($response);
        }
        return view('program.main');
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

        if ($request->ajax()) {
            try {

                // Decrypt src-params
                list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->codigo_registro_fase_usuario);
                if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
                    abort(403);
                }

                $registerPhase = RegistroFaseUsuario::find($codigo_registro_fase_usuario);
                if(!$registerPhase instanceof RegistroFaseUsuario) {
                    abort(404);
                }
                $registerPhase->observaciones_registro_fase_usuario = $request->observaciones_registro_fase_usuario;

                $registerPhase->save();

                $items = CategoriaProducto::getCategories();

                RecomProductoEval::where('codigo_registro_fase_usuario', $registerPhase->codigo_registro_fase_usuario)->delete();

                foreach ($items as $item) {
                    if($request->has("codigo_categoria_producto_$item->codigo_categoria_producto")) {

                        // Recom Product Eval
                        $recom = new RecomProductoEval;
                        $recom->codigo_registro_fase_usuario = $registerPhase->codigo_registro_fase_usuario;
                        $recom->codigo_estado = Estado::getState('active');
                        $recom->codigo_categoria_producto = $request->input('codigo_categoria_producto_'.$item->codigo_categoria_producto);
                        $recom->save();
                    }
                }

                return response()->json(['success' => true, 'codigo_categoria_producto' => $recom->codigo_categoria_producto]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Actualizacion Documentador', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de al actualizar la observación']);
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
}
