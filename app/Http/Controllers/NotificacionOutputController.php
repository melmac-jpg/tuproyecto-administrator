<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Log, Auth;

use App\Models\Seguridad\Modulo, App\Models\Core\Muro, App\Models\Core\MuroInstitucion, App\Models\Core\Estado, App\Models\Aprende\Curso, App\Models\Aprende\TipoCurso, App\Models\Aprende\OrientacionCurso, App\Models\Core\Contenido, App\Models\Core\Convocatoria, App\Models\Core\Evento;

class NotificacionOutputController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
		$modules = Modulo::getModules([], [Modulo::getModule('calendar'), Modulo::getModule('blog'), Modulo::getModule('learn'), Modulo::getModule('program')], $filter = null);
        return view('notification.output.create-edit', compact('modules'));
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

				if($request->channel == 'on'){
					$wall = new Muro;

					switch ($request->codigo_modulo) {
                        case Modulo::getModule('calendar'):

                            $event = Evento::getEvent($request->codigo_recurso_modulo);
							$link = session('institution')->url_institucion.'/'.$event->url_evento;

							$wall->texto_muro = trans('app.text.calendar', ['name' => $event->nombre_evento, 'link' => $link]);
                        break;
						case Modulo::getModule('learn'):

						$course = Curso::getCourse($request->codigo_recurso_modulo);
						$type_course = TipoCurso::getCourseTypeById($course->tipo_curso);
						$type = $type_course->url_tipo_curso;

						if($course->codigo_orientacion_curso == OrientacionCurso::courseOrientation('internal')){
							$link = session('institution')->url_institucion.'/'.$type.'/'.$course->url_categoria_curso.'/'.$course->url_curso;
						}

						if($course->codigo_orientacion_curso == OrientacionCurso::courseOrientation('external')){
							$link = $course->url_externa_curso;
						}

						$wall->texto_muro = trans('app.text.course', ['type' => $type, 'name' => $course->nombre_curso, 'link' => $link]);
						break;

						case Modulo::getModule('blog'):

						$content = Contenido::getArticle($request->codigo_recurso_modulo);
						$link = session('institution')->url_institucion.'/'.$content->url_contenido;

						$wall->texto_muro = trans('app.text.blog', ['name' => $content->nombre_contenido, 'link' => $link]);
						break;

						case Modulo::getModule('program'):

						$program = Convocatoria::getProgramById($request->codigo_recurso_modulo);
						if($program->tipo_convocatoria == Convocatoria::getCallType('internal')){
							$link = session('institution')->url_institucion.'/convocatoria/'.$program->url_convocatoria;
						}

						if($program->tipo_convocatoria == Convocatoria::getCallType('external')){
							$link = $program->url_externa_convocatoria;
						}

						$wall->texto_muro = trans('app.text.program', ['name' => $program->nombre_convocatoria, 'link' => $link]);
						break;
					}

					$wall->visibilidad_muro = Muro::getVisibility('public');
					$wall->codigo_modulo = $request->codigo_modulo;
					$wall->codigo_estado = Estado::getState('active');
					$wall->codigo_usuario = Auth::user()->codigo_usuario;
					$wall->codigo_recurso_modulo = $request->codigo_recurso_modulo;
					$wall->fecha_muro = date('Y-m-d');
					$wall->hora_muro = date('H:i:s');
					$wall->codigo_canal = null;
					$wall->save();

					$wallInstitution = new MuroInstitucion;
					$wallInstitution->codigo_muro = $wall->codigo_muro;
					$wallInstitution->codigo_institucion = session('institution')->codigo_institucion;
					$wallInstitution->codigo_estado = Estado::getState('active');
					$wallInstitution->save();
				}else {
					foreach ($request->channel as $value) {

						$wall = new Muro;

						switch ($request->codigo_modulo) {
							case Modulo::getModule('learn'):

							$course = Curso::getCourse($request->codigo_recurso_modulo);
							$type_course = TipoCurso::getCourseTypeById($course->tipo_curso);
							$type = $type_course->url_tipo_curso;

							if($course->codigo_orientacion_curso == OrientacionCurso::courseOrientation('internal')){
								$link = session('institution')->url_institucion.'/'.$type.'/'.$course->url_categoria_curso.'/'.$course->url_curso;
							}

							if($course->codigo_orientacion_curso == OrientacionCurso::courseOrientation('external')){
								$link = $course->url_externa_curso;
							}

							$wall->texto_muro = trans('app.text.course', ['type' => $type, 'name' => $course->nombre_curso, 'link' => $link]);
							break;

							case Modulo::getModule('blog'):

							$content = Contenido::getArticle($request->codigo_recurso_modulo);
							$link = session('institution')->url_institucion.'/'.$content->url_contenido;

							$wall->texto_muro = trans('app.text.blog', ['name' => $content->nombre_contenido, 'link' => $link]);
							break;

							case Modulo::getModule('program'):

							$program = Convocatoria::getProgramById($request->codigo_recurso_modulo);
							if($program->tipo_convocatoria == Convocatoria::getCallType('internal')){
								$link = session('institution')->url_institucion.'/convocatoria/'.$program->url_convocatoria;
							}

							if($program->tipo_convocatoria == Convocatoria::getCallType('external')){
								$link = $program->url_externa_convocatoria;
							}

							$wall->texto_muro = trans('app.text.program', ['name' => $program->nombre_convocatoria, 'link' => $link]);
							break;
						}

						$wall->visibilidad_muro = Muro::getVisibility('public');
						$wall->codigo_modulo = $request->codigo_modulo;
						$wall->codigo_estado = Estado::getState('active');
						$wall->codigo_usuario = Auth::user()->codigo_usuario;
						$wall->codigo_recurso_modulo = $request->codigo_recurso_modulo;
						$wall->fecha_muro = date('Y-m-d');
						$wall->hora_muro = date('H:i:s');
						$wall->codigo_canal = $value;
						$wall->save();

						$wallInstitution = new MuroInstitucion;
						$wallInstitution->codigo_muro = $wall->codigo_muro;
						$wallInstitution->codigo_institucion = session('institution')->codigo_institucion;
						$wallInstitution->codigo_estado = Estado::getState('active');
						$wallInstitution->save();
					}
				}


				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => 'Se ha notificado correctamente!!']);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'NotificacionOutputController:store', $e->getMessage()));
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
