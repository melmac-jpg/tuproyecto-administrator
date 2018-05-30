<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Log, DB;

use App\Models\Core\PreguntaEncuesta, App\Models\Core\OpcionPreguntaEncuesta, App\Models\Core\VerPregEncuesta, App\Models\Core\SubpreguntaEncuesta, App\Models\Core\Estado;

class PreguntaFormularioController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->ajax()){
			return response()->json(PreguntaEncuesta::getQuestionsByForm( $request->all() ));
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

			DB::beginTransaction();
			try {
				list($tipo_pregunta_encuesta, $tipo_campo_pregunta) = explode('_', $request->tipo_pregunta_encuesta);

				$question = new PreguntaEncuesta;
				$question->codigo_encuesta = $request->codigo_encuesta;
				$question->codigo_grupo_pregunta_encuesta = $request->codigo_grupo_pregunta_encuesta ? $request->codigo_grupo_pregunta_encuesta : null;
				$question->texto_pregunta_encuesta = preg_replace('/<p[^>]*>(.*)<\/p[^>]*>/i', '$1', $request->texto_pregunta_encuesta);
				$question->texto_opcional_pregunta = preg_replace('/<p[^>]*>(.*)<\/p[^>]*>/i', '$1', $request->texto_opcional_pregunta);
				$question->tipo_campo_pregunta = $tipo_campo_pregunta != '' ? $tipo_campo_pregunta : null;
				$question->tipo_pregunta_encuesta = $tipo_pregunta_encuesta;
				$question->longitud_pregunta_encuesta = $request->longitud_pregunta_encuesta ? $request->longitud_pregunta_encuesta : null ;
				$question->periodo_pregunta_encuesta = $request->periodo_pregunta_encuesta ? $request->periodo_pregunta_encuesta : null ;
				$question->opcional_pregunta_encuesta = $request->opcional_pregunta_encuesta ? TRUE : FALSE;
				$question->puntaje_pregunta_encuesta = $request->puntaje_pregunta_encuesta ? TRUE : FALSE;
				$question->codigo_estado = Estado::getState('active');
				$question->save();

				$version = new VerPregEncuesta;
				$version->codigo_version_encuesta = $request->codigo_version_encuesta;
				$version->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
				$version->numero_pregunta_version = $request->numero_pregunta_encuesta ? $request->numero_pregunta_encuesta : null;
				$version->clase_pregunta_encuesta = $question->clase_pregunta_encuesta ? $question->clase_pregunta_encuesta : 1 ;
				$version->codigo_estado = Estado::getState('active');
				$version->save();

				if( !is_null($request->options) ){
					foreach ($request->options as $value) {
						$option = new OpcionPreguntaEncuesta;
						$option->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
						$option->texto_opcion_encuesta = $value['texto_opcion_encuesta'];
						$option->orden_opcion_encuesta = $value['orden_opcion_encuesta'];
						$option->puntaje_opcion_encuesta = $value['puntaje_opcion_encuesta'] ? $value['puntaje_opcion_encuesta'] : null;
						$option->tipo_campo_opcion = $tipo_campo_pregunta != '' ? $tipo_campo_pregunta : null;
						$option->codigo_estado = Estado::getState('active');
						$option->save();
					}
				}

				$response = $question;
				$response->numero_pregunta_version = $version->numero_pregunta_version;
				$response->success = true;
				$response->message = 'La pregunta ha sido creada correctamente!!';

				// Commit Transaction
				DB::commit();
				return response()->json($response);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'PreguntaFormularioController:store', $e->getMessage()));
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
		// return $request->all();
		if($request->ajax()){
			$question = PreguntaEncuesta::find($id);
			if(!$question instanceof PreguntaEncuesta){
				throw new Exception("La pregunta no se encuentra", $id);
			}

			DB::beginTransaction();
			try {
				list($tipo_pregunta_encuesta, $tipo_campo_pregunta) = explode('_', $request->tipo_pregunta_encuesta);
				$question->codigo_grupo_pregunta_encuesta = $request->codigo_grupo_pregunta_encuesta ? $request->codigo_grupo_pregunta_encuesta : null;
				$question->texto_pregunta_encuesta = preg_replace('/<p[^>]*>(.*)<\/p[^>]*>/i', '$1', $request->texto_pregunta_encuesta);
				$question->texto_opcional_pregunta = preg_replace('/<p[^>]*>(.*)<\/p[^>]*>/i', '$1', $request->texto_opcional_pregunta);
				$question->tipo_campo_pregunta = $tipo_campo_pregunta ? $tipo_campo_pregunta : null;
				$question->tipo_pregunta_encuesta = $tipo_pregunta_encuesta;
				$question->longitud_pregunta_encuesta = $request->longitud_pregunta_encuesta ? $request->longitud_pregunta_encuesta : null ;
				$question->periodo_pregunta_encuesta = $request->periodo_pregunta_encuesta ? $request->periodo_pregunta_encuesta : null ;
				$question->opcional_pregunta_encuesta = $request->opcional_pregunta_encuesta ? TRUE : FALSE;
				$question->puntaje_pregunta_encuesta = $request->puntaje_pregunta_encuesta ? TRUE : FALSE;
				$question->codigo_estado = Estado::getState('active');
				$question->save();

				VerPregEncuesta::where('codigo_version_encuesta', '=', $request->codigo_version_encuesta)
					->where('codigo_pregunta_encuesta', '=', $id)
					->update(['codigo_version_encuesta' => $request->codigo_version_encuesta, 'codigo_pregunta_encuesta' => $question->codigo_pregunta_encuesta, 'numero_pregunta_version' => $request->numero_pregunta_encuesta ? $request->numero_pregunta_encuesta : null, 'clase_pregunta_encuesta' => $question->clase_pregunta_encuesta ? $question->clase_pregunta_encuesta : 1, 'codigo_estado' => Estado::getState('active') ]);

				if( $request->has('opciones_padre[]') && count($request->get('opciones_padre[]')) > 0 ){
					foreach ($request->get('opciones_padre[]') as $option) {
						$subquestion = SubpreguntaEncuesta::where('codigo_pregunta_encuesta', '=', $question->codigo_pregunta_encuesta)
							->where('codigo_estado', '=', Estado::getState('active'))
							->where('codigo_version_encuesta', '=', $request->codigo_version_encuesta)
							->where('codigo_opcion_encuesta', '=', $option)
							->first();

						if(!$subquestion instanceof SubpreguntaEncuesta){
							$subquestion = new SubpreguntaEncuesta;
							$subquestion->codigo_pregunta_encuesta = $question->codigo_pregunta_encuesta;
							$subquestion->cor_codigo_pregunta_encuesta = $request->pregunta_padre;
							$subquestion->codigo_estado = Estado::getState('active');
							$subquestion->codigo_opcion_encuesta = $option;
							$subquestion->orden_subpregunta_encuesta = $request->numero_pregunta_encuesta ? $request->numero_pregunta_encuesta : null;
							$subquestion->codigo_version_encuesta = $request->codigo_version_encuesta;
							$subquestion->save();
						}

						$arSubquestions[] = $subquestion;
					}

					$rSubquestions = collect($arSubquestions);
					SubpreguntaEncuesta::whereNotIn('codigo_opcion_encuesta', $rSubquestions->pluck('codigo_opcion_encuesta'))
						->where('codigo_pregunta_encuesta', '=', $question->codigo_pregunta_encuesta)
						->where('cor_codigo_pregunta_encuesta', '=', $request->pregunta_padre)
						->where('codigo_estado', '=', Estado::getState('active'))
						->where('codigo_version_encuesta', '=', $request->codigo_version_encuesta)
						->update(['codigo_estado' => Estado::getState('inactive')]);
				}

				// return data
				$response = $question;
				$response->numero_pregunta_encuesta = $request->numero_pregunta_encuesta;
				$response->success = true;
				$response->message = 'La pregunta ha sido editada correctamente!!';

				// Commit Transaction
				DB::commit();
				return response()->json($response);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'PreguntaFormularioController:update', $e->getMessage()));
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
}
