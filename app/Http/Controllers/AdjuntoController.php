<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use DB, Log;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use App\Models\Aprende\TemaCurso, App\Models\Core\Adjunto, App\Models\Aprende\AdjuntoTema, App\Models\Core\Estado, App\Models\Core\PrivacidadContenido;

class AdjuntoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->has('themeCourse')){
			$courseTheme = TemaCurso::find($request->themeCourse);
			if(!$courseTheme instanceof TemaCurso) {
	            response()->json(['success' => false, 'errors' => 'El código del Tema curso no se encuentra en el sistema, verifique!!! ']);
			}
			if ($request->ajax()) {
				return response()->json(Adjunto::getAttachments($courseTheme->codigo_tema_curso));
			}
		}
		abort(404);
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

			$courseTheme = TemaCurso::find($request->codigo_tema_curso);
			if(!$courseTheme instanceof TemaCurso) {
	            response()->json(['success' => false, 'errors' => 'El código del Tema curso no se encuentra en el sistema, verifique!!! ']);
			}

			$attachment = new Adjunto;

			// file upload
			if ($request->hasFile('file')){
				$file = $request->file('file');
				$result = Adjunto::upload($file->getRealPath(), $file->getClientOriginalName(), 'document');

				// Prepare response
				$response = new \stdClass();
				$response->direccion_adjunto = $file->getRealPath();
				$response->name = $file->getClientOriginalName();
				$response->success = true;

				return response()->json($response);
			}

			if ($attachment->isValid($data)) {
				DB::beginTransaction();
	            try {

					$attachment->fill($data);
					$attachment->codigo_privacidad_contenido = PrivacidadContenido::getPrivacy('public');
					$attachment->save();

					$attachmentTheme = new AdjuntoTema;
					$attachmentTheme->codigo_adjunto = $attachment->codigo_adjunto;
					$attachmentTheme->codigo_tema_curso = $request->codigo_tema_curso;
					$attachmentTheme->fehca_adjunto_tema = date('Y-m-d');
					$attachmentTheme->hora_adjunto_tema =  date('H:m:s');
					$attachmentTheme->url_adjunto = $request->direccion_adjunto;
					$attachmentTheme->codigo_estado = Estado::getState('active');
					$attachmentTheme->save();

                    // Commit Transaction
                    DB::commit();
                    return response()->json(['success' => true, 'message' => 'El adjunto ha sido creado correctamente!!', 'codigo_adjunto' => $attachment->codigo_adjunto]);

				}catch(\Exception $e){
	                DB::rollback();
	                Log::error(sprintf('%s:%s', 'AdjuntoController:store', $e->getMessage()));
	                return response()->json(['success' => false, 'errors' => trans('app.exception')]);
	            }
			}
			return response()->json(['success' => false, 'errors' => $attachment->errors]);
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
			$attachment = Adjunto::find($id);
			if(!$attachment instanceof Adjunto){
				response()->json(['success' => false, 'errors' => 'El adjunto no se encuentra en el sistema, verifique!!! ']);
			}

			DB::beginTransaction();
			try {
				$codigo_estado = $request->has('change_state') ? $request->codigo_estado == Estado::getState('active') ? Estado::getState('inactive') : Estado::getState('active') : $request->codigo_estado;

				AdjuntoTema::where('codigo_adjunto', $id)
					->where('codigo_tema_curso', $request->codigo_tema_curso)
					->update([
						'codigo_estado' => $codigo_estado
					]);

				$message = $codigo_estado == Estado::getState('active') ? 'activado' : 'inactivado';

				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => 'El adjunto ha sido '.$message.' correctamente!!', 'codigo_adjunto' => $attachment->codigo_adjunto, 'codigo_estado' => $codigo_estado]);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'AdjuntoController:update', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
			}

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
