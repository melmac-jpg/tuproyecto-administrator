<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;
use GrahamCampbell\Markdown\Facades\Markdown;

use TuProyecto;
use DB, Lang, Log, Auth, App;
use App\Models\Core\Contenido, App\Models\Core\TipoContenido, App\Models\Seguridad\Usuario, App\Models\Core\Estado, App\Models\Core\ContenidoInstitucion;

class ContenidoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {
            return response()->json(Contenido::getArticles());
        }
        return view('article.index');
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
		$contentTypes = TipoContenido::getTypes();
        return view('article.create-edit', compact('contentTypes'));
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
            $data['codigo_institucion'] = session('institution')->codigo_institucion;
            $data['codigo_estado'] = Estado::getState('active');
            $data['codigo_usuario'] = Auth::user()->codigo_usuario;
            $data['fecha_contenido'] = date('Y-m-d');
            $data['hora_contenido'] = date('H:m:s');
            $data['contador_like'] = 0;
            $data['contador_comentario'] = 0;
            $data['sync_algolia'] = 1;

			$content = new Contenido;
			if ($content->isValid($data)) {
				DB::beginTransaction();
	            try {
					$content->fill($data);
					$content->save();

					if($content instanceof Contenido){
						$institutionContent = new ContenidoInstitucion;
						$institutionContent->codigo_institucion = session('institution')->codigo_institucion;
						$institutionContent->codigo_estado = Estado::getState('active');
						$institutionContent->codigo_contenido = $content->codigo_contenido;
						$institutionContent->landing_contenido = $content->landing_contenido;
						$institutionContent->codigo_tipo_cont_institucion = $data['codigo_tipo_cont_institucion'];
						$institutionContent->save();
					}

                    // Commit Transaction
                    DB::commit();
                    return response()->json(['success' => true, 'message' => 'El contenido ha sido creado correctamente!!', 'codigo_contenido' => $content->codigo_contenido]);

				}catch(\Exception $e){
	                DB::rollback();
	                Log::error(sprintf('%s:%s', 'Insertar contenido', $e->getMessage()));
	                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de insertar el contenido']);
	            }
			}
			return response()->json(['success' => false, 'errors' => $content->errors]);
		}
		abort(404);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, $id)
    {
		if(!is_numeric($id)) {
            abort(404);
        }

		$contentTypes = TipoContenido::getTypes();
		$content = Contenido::getArticle($id);
		if(!$content instanceof Contenido){
			abort(404);
		}

		$texto_contenido = Markdown::convertToHtml($content->texto_contenido);
		if($texto_contenido){
			$content->texto_contenido = $texto_contenido;
		}

		if($request->ajax()){
			return response()->json($content);
		}

		return view('article.detail', compact('content', 'contentTypes'));
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        if(!is_numeric($id)) {
            abort(404);
        }

		$contentTypes = TipoContenido::getTypes();
		$content = Contenido::getArticle($id);
		if(!$content instanceof Contenido){
			abort(404);
		}

        return view('article.create-edit', compact('content', 'contentTypes'));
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
			$data = $request->all();
			$data['codigo_institucion'] = session('institution')->codigo_institucion;
            $data['codigo_estado'] = Estado::getState('active');
			$data['codigo_usuario'] = Auth::user()->codigo_usuario;
            $data['fecha_contenido'] = date('Y-m-d');
            $data['hora_contenido'] = date('H:m:s');
            $data['contador_like'] = 0;
            $data['contador_comentario'] = 0;
            $data['sync_algolia'] = 1;

			if(!is_numeric($id)) {
				abort(404);
			}

			$content = Contenido::find($id);
			if(!$content instanceof Contenido){
				DB::rollback();
				return response()->json(['success' => false, 'errors' => 'El código del contenido no se encuentra en el sistema ']);
			}

			$institutionContent = ContenidoInstitucion::getInstitutionContent($id);
			if(!$institutionContent instanceof ContenidoInstitucion){
				DB::rollback();
				return response()->json(['success' => false, 'errors' => 'El código del contenido no se encuentra en el sistema ']);
			}

			if ($content->isValid($data)) {
				DB::beginTransaction();
	            try {
					$content->fill($data);
					$content->save();

					if($content instanceof Contenido){
						$institutionContent->landing_contenido = $content->landing_contenido;
						$institutionContent->codigo_tipo_cont_institucion = $data['codigo_tipo_cont_institucion'];
						$institutionContent->save();
					}

                    // Commit Transaction
                    DB::commit();
                    return response()->json(['success' => true, 'message' => 'Contenido actualizado correctamente!!', 'codigo_contenido' => $content->codigo_contenido]);

				}catch(\Exception $e){
	                DB::rollback();
	                Log::error(sprintf('%s:%s', 'Actualizar contenido', $e->getMessage()));
	                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de actualizar el contenido']);
	            }
			}
			return response()->json(['success' => false, 'errors' => $content->errors]);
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
