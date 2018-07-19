<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use SendEmail, TuProyecto, Log, DB;

use App\Models\Core\Asesoria, App\Models\Core\TemaMentoria, App\Models\Core\Estado , App\Models\Seguridad\Usuario, App\Models\Aprende\AsesoriaInstitucion, App\Models\Core\Entidad;

class AsesoriaController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,mentoria');
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()){
			if($request->has('entity') && !empty($request->entity)){
				return response()->json( Asesoria::mentoring( $request->all() ) );
			}
			return Asesoria::getMentoring( $request->all() );
		}

		$mentorThemes = TemaMentoria::getThemesList();
        $states = Estado::getStates([], [Estado::getState('active'), Estado::getState('rejected'), Estado::getState('pending')], $filter = null);

		return view('mentor.index', compact('mentorThemes', 'states'));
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
        // return $request->all();
		$user_mentoring = Usuario::where('correo_electronico', $request->correo_electronico)->first();
		if(!$user_mentoring instanceof Usuario) {
			abort(404);
		}

		$entity = Entidad::select('usuario.codigo_usuario','usuario.nombre_usuario','entidad.codigo_entidad', 'seg_codigo_usuario')
			->join('seguridad.usuario','entidad.codigo_usuario','=','usuario.codigo_usuario')
			->where('nickname_usuario', '=', $request->entity)
			->first();
		if(!$entity instanceof Entidad) {
			abort(404);
		}

		$user = Usuario::find($entity->seg_codigo_usuario);
		if(!$user instanceof Usuario) {
			abort(404);
		}

		if($request->ajax()){
			$asesoria = new Asesoria;
			DB::beginTransaction();
			try {
				// Asesoria
				$asesoria->descripcion_asesoria = transtp('mentoring.description');
				$asesoria->codigo_tipo_asesoria = $request->codigo_tipo_asesoria;
				$asesoria->codigo_estado = Estado::getState('active');
				$asesoria->codigo_usuario = $user->codigo_usuario;
				$asesoria->fecha_asesoria = date('Y-m-d');
				$asesoria->hora_asesoria = date('H:i:s');
				$asesoria->seg_codigo_usuario = $user_mentoring->codigo_usuario;
				$asesoria->codigo_entidad = $entity->codigo_entidad;
				$asesoria->save();

				$questionInstitution = new AsesoriaInstitucion;
				$questionInstitution->codigo_asesoria = $asesoria->codigo_asesoria;
				$questionInstitution->codigo_institucion = session('institution')->codigo_institucion;
				$questionInstitution->codigo_estado = Estado::getState('pending');
				$questionInstitution->save();

				$codigo_asesoria = TuProyecto::encryptSrcParams([$asesoria->codigo_asesoria]);

				// Send notification
				$data = [];
				$data['_template'] = 'emails.mentoring.requestprocess';
				$data['_inst'] = session('institution')->codigo_institucion;
				$data['_subject'] = 'Solicitud de proceso de acompañamiento';
				$data['_to'] = $user_mentoring->correo_electronico;
				$data['_to_name'] = ucwords(strtolower($user_mentoring->nombre_usuario));
				$data['_url_action'] = sprintf("/%s/%s", 'mentoria/preguntas/aceptar', $codigo_asesoria);
				$data['_requesting'] = ucwords(strtolower($user->nombre_usuario));
				$data['_entity'] = ucwords(strtolower($entity->nombre_usuario));
				$data['_desc'] = $asesoria->descripcion_asesoria;
				SendEmail::notification($data);

				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'codigo_asesoria' => $asesoria->codigo_asesoria, 'message' => 'Se ha creado la asesoría correctamente.']);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'AsesoriaController:store', $e->getMessage()));
				return response()->json(array('success' => false, 'errors' => trans('app.exception')));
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
		if(!is_numeric($id)){
			abort(404);
		}

		$mentor = Asesoria::getMentor($id);
		if(!$mentor instanceof Asesoria){
			abort(404);
		}

		$attached = $mentor->attachedAdvice()->get();

        return view('mentor.detail', compact('mentor', 'attached'));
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
