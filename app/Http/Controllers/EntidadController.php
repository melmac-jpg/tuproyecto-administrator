<?php

namespace App\Http\Controllers;

use App\Models\Core\ClaseEmprendimiento;
use App\Models\Core\ClaseEmprendimientoInstitucion;
use App\Models\Core\PrivacidadContenido;
use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Log, TuProyecto, Response, Lang,  Config, Auth;

use App\Models\Core\Entidad, App\Models\Seguridad\Usuario, App\Models\Seguridad\Rol, App\Models\Core\UsuarioInstitucion, App\Models\Core\DatoEntidad, App\Models\Core\Ciudad, App\Models\Core\Estado, App\Models\Core\TemaMentoria,  App\Models\Core\TipoIdentificacion;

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
		  $entityTypes = ClaseEmprendimiento::getClasses();
		  return view('project.create-edit', compact('identificationType','entityTypes','cities'));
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
			$data = $request->all();
			$entity = new Entidad;
			if ($entity->isValid($data)) {

        DB::beginTransaction();
				try {

					//User
					$user = new Usuario;
          $user->fill($data);
					$user->codigo_estado = Estado::getState('active');
					//$user->nombre_usuario = $data['nombre_usuario'];
					//$user->codigo_ciudad = $data['codigo_ciudad'];
					$user->tipo_usuario = Usuario::typeUser('entity');
					$user->imagen_usuario = $data['imagen_entidad'];
					$username = TuProyecto::unwantedCharacters($data['nombre_usuario']);
					// Validate unique nickname
					$usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
					$user->nickname_usuario = $usernickname;

					if( $request->has('identificacion_entidad') && $data['identificacion_entidad'] != '' ){
						$user->identificacion_usuario = $data['identificacion_entidad'];
					}

          if( $request->has('descripcion_proyecto') && $data['descripcion_proyecto'] != '' ){
            $user->biografia_usuario = $data['descripcion_proyecto'];
          }

          if( $request->has('codigo_tipo_identificacion_entidad') && $data['codigo_tipo_identificacion_entidad'] != '' ){
            $user->tipo_identificacion_usuario = $data['codigo_tipo_identificacion_entidad'];
          }

					if( $request->has('pagina_web_entidad') && $data['pagina_web_entidad'] != '' ){
						$user->pagina_web_usuario = $data['pagina_web_entidad'];
					}

					if( $request->has('telefono_usuario') && $data['telefono_usuario']!= '' ){
						$user->telefono_usuario = $data['telefono_usuario'];
					}

					$user->save();
					//user Institution
					$userInstitution = new UsuarioInstitucion;
					$userInstitution->codigo_usuario = $user->codigo_usuario;
					$userInstitution->codigo_institucion =  session('institution')->codigo_institucion;
					$userInstitution->codigo_estado = Estado::getState('active');
					$userInstitution->fecha_registro_usuario = date('Y-m-d');
					$userInstitution->hora_registro_usuario = date('H:i:s');
					$userInstitution->codigo_rol = Rol:: getRol('user');
					$userInstitution->save();

					// Entity

          $entity->fill($data);
					$entity->codigo_usuario = $user->codigo_usuario;
					$entity->seg_codigo_usuario = Auth::user()->codigo_usuario;
          $entity->codigo_clase_empre_insti = $data['codigo_clase_empre_insti'];
					if($request->has('codigo_categoria_clase_espacio') && $data['codigo_categoria_clase_espacio']!=0){
						$entity->codigo_categoria_clase_espacio = $data['codigo_categoria_clase_espacio'];
					}
					$entity->save();

					//Data Entity
					$dataEntity = new DatoEntidad;
					$dataEntity->codigo_usuario_institucion = $userInstitution->codigo_usuario_institucion;
					$dataEntity->codigo_privacidad_contenido = PrivacidadContenido::getPrivacy('public');
					$dataEntity->codigo_estado = Estado::getState('active');
					if($request->has('codigo_categoria_proyecto') && $data['codigo_categoria_proyecto']!=0){
						$dataEntity->codigo_categoria_proyecto = $data['codigo_categoria_proyecto']; /// Tipo proyecto
					}

					$classEntrepreneurship = ClaseEmprendimientoInstitucion::find($entity->codigo_clase_empre_insti);
					if(!$classEntrepreneurship instanceof ClaseEmprendimientoInstitucion) {
            Log::error(sprintf('%s:%s', 'Entidad:store' ,'ClaseEmprendimientoInstitucion not found'));
						abort(404, 'ClaseEmprendimientoInstitucion not found');
					}

					switch ($classEntrepreneurship->codigo_clase_emprendimiento) {
						case ClaseEmprendimiento::getClass('entrepreneurship'):
							if($request->has('codigo_etapa_proyecto')){
								$dataEntity->codigo_etapa_proyecto = $data['codigo_etapa_proyecto'];
							}
							break;

						case ClaseEmprendimiento::getClass('company'):
							if($request->has('codigo_etapa_proyecto')){
								$dataEntity->codigo_etapa_proyecto = $data['codigo_etapa_proyecto'];
							}
							break;
					}
					$dataEntity->save();

					// Commit Transaction
					DB::commit();
          return response()->json(['success' => true, 'message' => 'La entidad ha sido creada correctamente!!', 'codigo_entidad' => $entity->codigo_entidad, 'redirect' => true]);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'Entidad:store rollback', $e->getMessage()));
					return Response::json(array('success' => false, 'errors' => Lang::get('app.exception')));
				}
			}

      Log::error(sprintf('%s:%s', 'Entidad:store rollback', $entity->errors));
			return Response::json(array('success' => false, 'errors' => $entity->errors));
		}
    Log::error(sprintf('%s:%s', 'Entidad:store Error 400 BadRequest: must be ajax'));
		abort(400, 'Request is not ajax');
	}


	/**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, $url)
    {
		  $entity =  Entidad::getEntityUrl($url);

		  if(!$entity instanceof Entidad) {
            abort(404, 'entity not founded');
		  }
		  $entityBuild = Entidad::buildEntity($entity);
		  $mentorThemes = TemaMentoria::getThemesList();

      if ($request->ajax()) {
        return response()->json($entityBuild);
      }
        return view('project.detail', compact('entityBuild', 'mentorThemes'));
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $url
     * @return \Illuminate\Http\Response
     */
    public function edit($url)
    {

      $entity =  Entidad::getEntityUrl($url);
      if(!$entity instanceof Entidad){
        Log::error(sprintf('%s:%s %s', 'Entidad:store' ,'No se encuentra la entidad con id:', $id));
        abort(404, 'Entidad not found');
      }

      $project = Entidad::buildEntity($entity);

      $identificationType = TipoIdentificacion::identificationType();
      $cities = Ciudad::getCities();
      $entityTypes = ClaseEmprendimiento::getClasses();
      Log::debug(['project'=>$project]);
      return view('project.create-edit', compact('project','identificationType','entityTypes','cities'));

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

			DB::beginTransaction();
      try {
        $entity = Entidad::find($codigo_entidad);
        if(!$entity instanceof Entidad) {
            throw new \Exception("Entidad no encontrada {$codigo_entidad}");
        }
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
        return response()->json(['success' => false, 'message' => 'recurso no encontrado'] ) ;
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
