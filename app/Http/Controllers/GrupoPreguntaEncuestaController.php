<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Log, DB;

use App\Models\Core\GrupoPreguntaEncuesta;

class GrupoPreguntaEncuestaController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->ajax()){
			return response()->json(GrupoPreguntaEncuesta::getGroups($request));
		}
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
			$group = new GrupoPreguntaEncuesta;
			if ($group->isValid($data)) {
				DB::beginTransaction();
				try {
					$group->fill($data);
					$group->desc_grupo_pregunta_encuesta = preg_replace('/\<p>/', '', $request->desc_grupo_pregunta_encuesta);
					$group->nombre_grupo_pregunta_encuesta = preg_replace('/\<p>/', '', $request->nombre_grupo_pregunta_encuesta);
					$group->save();

					$response = $group;
					$response->success = true;
					$response->message = 'Se ha creado el grupo correctamente!!';

					// Commit Transaction
					DB::commit();
					return response()->json($response);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'GrupoPreguntaEncuestaController:store', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => trans('app.exception')]);
				}
			}
			return response()->json(['success' => false, 'errors' => $group->errors]);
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
        //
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
