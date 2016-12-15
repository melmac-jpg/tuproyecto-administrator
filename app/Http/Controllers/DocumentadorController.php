<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log, View;
use App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\CategoriaProducto, App\Models\Core\RecomProductoEval, App\Models\Core\ResultadoEvaluation, App\Models\Core\GrupoItemEval, App\Models\Core\ComenDocumentador;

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
            $response = ResultadoEvaluation::buildResultEvaluation($register);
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

            DB::beginTransaction();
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

                $groups = GrupoItemEval::select('nombre_grupo_item_eval', 'codigo_grupo_item_eval')->get();
            
                foreach ($groups as $group) {
                    if($request->has("texto_comentario_documentador_$group->codigo_grupo_item_eval")) {
                        
                        $comentDoc = ComenDocumentador::where('codigo_registro_fase_usuario', $registerPhase->codigo_registro_fase_usuario)->where('codigo_grupo_item_eval',$group->codigo_grupo_item_eval)->first();
                        
                        if($comentDoc instanceof ComenDocumentador) {
                            // Update Coment Document
                            ComenDocumentador::where('codigo_registro_fase_usuario', $registerPhase->codigo_registro_fase_usuario)->where('codigo_grupo_item_eval', $group->codigo_grupo_item_eval)
                             ->update(['texto_comentario_documentador' => $request->input('texto_comentario_documentador_'.$group->codigo_grupo_item_eval), 'fecha_comentario_documentador' => date('Y-m-d')]);
                        }else{
                            // Coment Documenter
                            $comentDoc = new ComenDocumentador();
                            $comentDoc->codigo_registro_fase_usuario = $registerPhase->codigo_registro_fase_usuario;
                            $comentDoc->codigo_grupo_item_eval = $group->codigo_grupo_item_eval;
                            $comentDoc->codigo_estado = Estado::getState('active');                          
                            $comentDoc->fecha_comentario_documentador = date('Y-m-d');
                            $comentDoc->texto_comentario_documentador = $request->input('texto_comentario_documentador_'.$group->codigo_grupo_item_eval);
                            $comentDoc->save();
                        }

                    }
                }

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

                // Prepare response
                $response = ResultadoEvaluation::buildResultEvaluation(RegistroFaseUsuario::getRegisterPhase($registerPhase->codigo_registro_fase_usuario));
                $response->success = true;
                // Commit Transaction
                DB::commit();
                return response()->json($response);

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

    /**
     * Export pdf the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function exportar($id)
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

        $dataEval = ResultadoEvaluation::buildResultEvaluation($register);
        $data = [];
        $data['data'] = $dataEval;
        $data['categories'] = CategoriaProducto::getCategories($codigo_registro_fase_usuario);
        $data['title'] = $dataEval->nombre_usuario;
        $data['recommendation'] = ResultadoEvaluation::getResultEvaluations($dataEval->codigo_evaluacion_emprendimiento, $register);

        // Export pdf
        $pdf = App::make('dompdf.wrapper');
        $pdf->loadHTML(view('reports.program.innpulsa.registrofase', $data)->render());

        return $pdf->download(sprintf('%s.pdf', 'documentador'));
    }
}
