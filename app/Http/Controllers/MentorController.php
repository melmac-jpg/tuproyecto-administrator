<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Datatables, Log, DB, SendEmail;

use App\Models\Seguridad\Usuario, App\Models\Seguridad\RolUsuario, App\Models\Core\Estado;

class MentorController extends Controller
{
    /**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,mentoria/mentores');
        $this->middleware('ability:admin|super-admin,edit,mentoria/mentores', ['only' => ['update']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->ajax()){
			return Datatables::of( Usuario::getUsers( $request->all() ))->make(true);
		}

		$states = Estado::getStates([], [Estado::getState('active'), Estado::getState('inactive'), Estado::getState('review')], $filter = null);
        return view('mentor.advisory.index', compact('states'));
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
		if(!is_numeric($id)) {
            abort(404);
        }

		$user = Usuario::getMentor($id);
		if(!$user instanceof Usuario){
			abort(404);
		}

		$advisory = Usuario::buildUser($user);

      if ($request->ajax()) {
        return response()->json($advisory);
      }

		return view('mentor.advisory.detail', compact('advisory'));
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
			$message = 'activado';
			$codigo_estado = '';

			$user = Usuario::find($id);
			if(!$user instanceof Usuario){
				throw new \Exception("Mentor no encontrado {$id}");
			}

			$userRole = RolUsuario::getRoleUser( $request->all() );
			if(!$userRole instanceof RolUsuario){
				throw new \Exception("Rol usuario no encontrado");
			}

			DB::beginTransaction();
			try {

				if($request->codigo_estado != Estado::getState('rejected')){
					$codigo_estado = $userRole->codigo_estado == Estado::getState('inactive') || $userRole->codigo_estado == Estado::getState('review') ? Estado::getState('active') : Estado::getState('inactive');

					RolUsuario::where('user_id', $request->codigo_usuario)
						->where('role_id', $request->role)
						->update([
							'codigo_estado' => $codigo_estado
						]);

					if($codigo_estado == Estado::getState('inactive')){
						$message = 'inactivado';
					}

					if($request->codigo_estado == Estado::getState('review')){
						// Send notification
						$data = [];
						$data['_template'] = 'emails.mentoring.mentorconfirm';
						$data['_inst'] = session('institution')->codigo_institucion;
						$data['_subject'] = 'Aceptación mentor';
						$data['_url_action']  = sprintf("/%s/%s", 'mentoria/mentores', $user->nickname_usuario);
						$data['_to'] = $user->correo_electronico;
						$data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
						SendEmail::notification($data);
					}
				}else{
					// Delete role user
					$user->detachRole($userRole->role_id);

					// Send notification
					$data = [];
					$data['_template'] = 'emails.mentoring.rejectapplicationadvice';
					$data['_inst'] = session('institution')->codigo_institucion;
					$data['_subject'] = 'Solicitud a mentor';
					$data['_to'] = $user->correo_electronico;
					$data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
					SendEmail::notification($data);
					$message = 'rechazado';
				}

				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => "El mentor {$user->nombre_usuario} ha sido {$message} correctamente!!", 'codigo_usuario' => $user->codigo_usuario, 'codigo_estado' => $codigo_estado]);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'MentorController:update', $e->getMessage()));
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
