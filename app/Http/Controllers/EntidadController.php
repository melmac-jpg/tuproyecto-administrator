<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Log, TuProyecto;

use App\Models\Core\Entidad, App\Models\Seguridad\Usuario, App\Models\Core\Ciudad, App\Models\Core\Estado, App\Models\Core\TemaMentoria, App\Models\Core\TipoIdentificacion;

class EntidadController extends Controller
{
	/**
     * Instantiate a new EntidadController instance.
     */
    public function __construct()
    {
		$this->middleware('ability:admin|super-admin,view,entidad', ['except' => ['search', 'update']]);
        $this->middleware('ability:admin|super-admin,create,entidad', ['only' => ['create', 'store']]);
        $this->middleware('ability:admin|super-admin,edit,entidad', ['only' => ['edit', 'update']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {
			if($request->has('data') && !empty($request->data)){
				return Entidad::getEntities( $request->all() );
			}

			if($request->has('entity') && !empty($request->entity)){
				return Entidad::getEntityUrl($request->entity);
			}
            return Entidad::entities( $request->all() );
        }
		$states = Estado::getStates([], [Estado::getState('active'), Estado::getState('inactive')], $filter = null);
		return view('project.index', compact('states'));
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
		$identificationType = TipoIdentificacion::identificationType();
		$cities = Ciudad::getCities();
		$entityTypes = Entidad::$typeEntityList;
		return view('project.create-edit', compact('identificationType','entityTypes','cities'));
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
	public function store()
	{
		if (Request::ajax()) {
			$data = Input::all();
			$entity = new Entidad;
			if ($entity->isValid($data)) {

				DB::beginTransaction();
				try {
					//User
					$user = new Usuario;
					$user->codigo_estado = Estado::getState('active');
					$user->nombre_usuario = Input::get('nombre_usuario');
					$user->codigo_ciudad = Input::get('codigo_ciudad');
					$user->tipo_usuario = Usuario::typeUser('entity');
					$user->imagen_usuario = Config::get('tuproyecto.no_project_image');
					$username = TuProyecto::unwantedCharacters(Input::get('nombre_usuario'));
					// Validate unique nickname
					$usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
					$user->nickname_usuario = $usernickname;
					if( Input::has('identificacion_usuario') && Input::get('identificacion_usuario') != '' ){
						$user->identificacion_usuario = Input::get('identificacion_usuario');
					}

					if( Input::has('pagina_web_usuario') && Input::get('pagina_web_usuario') != '' ){
						$user->pagina_web_usuario = Input::get('pagina_web_usuario');
					}

					if( Input::has('telefono_usuario') && Input::get('telefono_usuario') != '' ){
						$user->telefono_usuario = Input::get('telefono_usuario');
					}

					if( Input::has('fecha_nacimiento_usuario') && Input::get('fecha_nacimiento_usuario') != '' ){
						$user->fecha_nacimiento_usuario = Input::get('fecha_nacimiento_usuario');
					}

					$user->save();

					//user Institution
					$userInstitution = new UsuarioInstitucion;
					$userInstitution->codigo_usuario = $user->codigo_usuario;
					$userInstitution->codigo_institucion = RegistroSesion::getInstitution();
					$userInstitution->codigo_estado = Estado::getState('active');
					$userInstitution->fecha_registro_usuario = date('Y-m-d');
					$userInstitution->hora_registro_usuario = date('H:i:s');
					$userInstitution->codigo_rol = Rol::getRole('user');
					$userInstitution->save();

					// Entity
					$entity->fill($data);
					$entity->codigo_usuario = $user->codigo_usuario;
					$entity->seg_codigo_usuario = Auth::user()->codigo_usuario;
					$entity->codigo_clase_empre_insti = Input::get('codigo_clase_empre_insti');
					if(Input::has('codigo_categoria_clase_espacio') && Input::get('codigo_categoria_clase_espacio')!=0){
						$entity->codigo_categoria_clase_espacio = Input::get('codigo_categoria_clase_espacio');
					}
					$entity->save();

					//Data Entity
					$dataEntity = new DatoEntidad;
					$dataEntity->codigo_usuario_institucion = $userInstitution->codigo_usuario_institucion;
					$dataEntity->codigo_privacidad_contenido = PrivacidadContenido::getPrivacy('public');
					$dataEntity->codigo_estado = Estado::getState('active');
					if(Input::has('codigo_categoria_proyecto') && Input::get('codigo_categoria_proyecto')!=0){
						$dataEntity->codigo_categoria_proyecto = Input::get('codigo_categoria_proyecto');
					}

					$classEntrepreneurship = ClaseEmprendimientoInstitucion::find($entity->codigo_clase_empre_insti);
					if(!$classEntrepreneurship instanceof ClaseEmprendimientoInstitucion) {
						abort(404);
					}

					switch ($classEntrepreneurship->codigo_clase_emprendimiento) {
						case ClaseEmprendimiento::getClass('entrepreneurship'):
							if(Input::has('codigo_etapa_proyecto')){
								$dataEntity->codigo_etapa_proyecto = Input::get('codigo_etapa_proyecto');
							}
							break;

						case ClaseEmprendimiento::getClass('company'):
							if(Input::has('codigo_etapa_proyecto')){
								$dataEntity->codigo_etapa_proyecto = Input::get('codigo_etapa_proyecto');
							}
							break;
					}

					$dataEntity->save();

					// Queue email
					// Queue::push('App\Entidad@notification',['codigo_entidad' => $entity->codigo_entidad,'codigo_institucion' => $userInstitution->codigo_institucion]);

					// Prepare response
					$response = Entidad::buildEntity(Entidad::getEntityUrl($user->nickname_usuario));
					$response->success = true;

					// Commit Transaction
					DB::commit();
					return Response::json($response);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'ProyectoController:store', $e->getMessage()));
					return Response::json(array('success' => false, 'errors' => Lang::get('app.exception')));
				}
			}
			return Response::json(array('success' => false, 'errors' => $entity->errors));
		}
		abort(404);
	}


	/**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($url)
    {
		$entity =  Entidad::getEntityUrl($url);

		if(!$entity instanceof Entidad) {
            abort(404);
		}
		$entityBuild = Entidad::buildEntity($entity);
		$mentorThemes = TemaMentoria::getThemesList();

        return view('project.detail', compact('entityBuild', 'mentorThemes'));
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

			// Decrypt src-params
            list($codigo_entidad) = TuProyecto::decryptSrcParams($id);
            if(!$codigo_entidad || !is_numeric($codigo_entidad)) {
                abort(403);
            }

			$entity = Entidad::find($codigo_entidad);
			if(!$entity instanceof Entidad) {
				throw new \Exception("Entidad no encontrada {$codigo_entidad}");
			}

			DB::beginTransaction();
            try {
				$entity->codigo_clase_empre_insti = $request->codigo_clase_empre_insti;
				$entity->save();

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se ha editado la clasificación correctamente!!']);

            }catch(\Exception $e){
                DB::rollback();
				Log::error(sprintf('%s:%s', 'EntidadController:update', $e->getMessage()));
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

    public function search(Request $request)
    {
        if($request->ajax()) {
            return Entidad::getEntities($request->all());
        }
        abort(403);
    }
}
