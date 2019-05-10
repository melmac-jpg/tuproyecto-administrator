<?php

namespace App\Http\Controllers;



use App\Models\Core\Convocatoria;
use DB, Lang, App, Log, Auth;
use App\Models\Core\Adjunto, App\Models\Core\AdjuntoConvocatoria, App\Models\Core\Estado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Input;


class AdjuntoConvocatoriaController extends Controller
{

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
		$adjuntoConvocatoria = AdjuntoConvocatoria::getAttachementForAnnouncement(Input::get('codigo_convocatoria'));
		return response()->json($adjuntoConvocatoria);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
		return response()->json(['name' => 'create']);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
    	if ($request->ajax()) {
			DB::beginTransaction();
			try {

				$adjunto = new Adjunto();
				$adjunto->codigo_tipo_adjunto = 1;
				$adjunto->direccion_adjunto = $request['direccion_adjunto'];
				$adjunto->nombre_adjunto = $request['nombre_adjunto'];
				$adjunto->save();

				$adjuntoConvocatoria = new AdjuntoConvocatoria();
				$adjuntoConvocatoria->codigo_convocatoria = $request['codigo_convocatoria'];
				$adjuntoConvocatoria->codigo_adjunto = $adjunto->codigo_adjunto;
				$adjuntoConvocatoria->codigo_estado = Estado::getState('active');
				$adjuntoConvocatoria->save();

				DB::commit();
				return response()->json(['success' => true, 'message' => 'La convocatoria ha sido editada correctamente!!', 'codigo_adjunto' => $adjunto->codigo_adjunto, 'redirect' => true]);
			} catch (\Exception $e) {
				DB::rollback();
				Log::error(sprintf('%s:%s', 'AdjuntoConvocatoria:store', $e->getMessage()));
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
		return response()->json(['name' => 'show']);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
		return response()->json(['name' => 'edit']);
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
    	dd('Update');
		return response()->json(['name' => 'update']);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
    	try {
    		$codigo_convocatoria = Input::get('codigo_convocatoria');
    		$codigo_adjunto = Input::get('codigo_adjunto');
    		dd('Convocatoria: '.$codigo_convocatoria.' Adjunto: '.$codigo_adjunto);
			$convocatoria =  Convocatoria::find($codigo_convocatoria);
			if (!$convocatoria instanceof Convocatoria) {
				abort(404);
			}
		} catch (\Exception $e) {
			dd('Algo salio mal');
		}
		return response()->json(['name' => 'destroy']);
    }
}
