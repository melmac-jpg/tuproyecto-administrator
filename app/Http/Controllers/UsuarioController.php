<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Auth\Passwords\PasswordBroker;

use DB, Lang, App, Log, Hash, Input, Excel, SendEmail, Datatables, TuProyecto;

use App\Models\Core\Persona, App\Models\Seguridad\Usuario, App\Models\Core\NivelEducacion, App\Models\Core\TipoIdentificacion, App\Models\Core\UsuarioInstitucion, App\Models\Seguridad\Rol, App\Models\Core\Estado;

class UsuarioController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view', ['except' => ['verifyEmail', 'search']]);
        $this->middleware('ability:admin|super-admin,export,usuario', ['only' => ['exportar']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->ajax()) {
			return Datatables::of( Usuario::getUsers( $request->all() ))->make(true);
        }
        
	    return view('users.main');
    }


    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        $genders = Usuario::$gender;
        $levelsEducation = NivelEducacion::levelsEducation();
        $identificationType = TipoIdentificacion::identificationType();
        return view('users.create-edit', compact('genders', 'levelsEducation', 'identificationType'));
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

            $user = Usuario::validateMail( $request->all() );
            if($user instanceof Usuario){
                return response()->json(['success' => false, 'errors' => "Ya existe el usuario con correo $request->correo_electronico, verifique."]);
            }else{
                $user = new Usuario;
            }

            if ($user->isValid($data)) {
				DB::beginTransaction();
				try {
                    $password = str_random(8);

					$user->fill($data);
					$user->password = Hash::make($password);
					$user->codigo_estado = Estado::getState('active');
					$user->tipo_usuario = Usuario::typeUser('person');
					$user->codigo_institucion = session('institution')->codigo_institucion;
					$user->nickname_usuario = Usuario::validateNinckname(str_slug(str_limit($request->nombre_usuario, 16), ""));
                    $user->save();
                 
                    $person = new Persona;
                    $person->fill($data);
                    $person->codigo_usuario = $user->codigo_usuario;
                    $person->save();                    
                    
					$userInstitution = new UsuarioInstitucion;
					$userInstitution->codigo_usuario = $user->codigo_usuario;
                    $userInstitution->codigo_estado = Estado::getState('active');
					$userInstitution->codigo_institucion = session('institution')->codigo_institucion;
                    $userInstitution->codigo_rol = Rol::getRol('user');
                    $userInstitution->fecha_registro_usuario = date('Y-m-d');
                    $userInstitution->hora_registro_usuario = date('H:i:s');
                    $userInstitution->save();

                    // register activity
                    activity()
                        ->performedOn($user)
                        ->withProperties([
                            'attributes' => [
                                'user' => $user->nombre_usuario,
                                'user_id' => $user->codigo_usuario
                            ] ])
                        ->log('activitylog.user.created');
                        
                    $token = $user->createToken('register')->accessToken;
dd($token);
                    $email = TuProyecto::encryptSrcParams([$user->correo_electronico]);
                    // Send notification
                    $data = [];
                    $data['_inst'] = session('institution')->codigo_institucion;
                    $data['_to'] = $user->correo_electronico;
                    $data['_password'] = $password;
                    $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
                    $data['_subject'] = "Confirmación de registro plataforma";
                    $data['_template'] = 'emails.user.createaccount';
                    $data['_url_action_change_password']  = "/password/reset/$user->tokens?email=$user->correo_electronico";
                    $data['_url_action_activate_account']  = "/usuario/confirmacion/{$email}";

                    SendEmail::notification($data);
                    
					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'El usuario ha sido creado correctamente.', 'codigo_usuario' => $user->codigo_usuario]);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'UsuarioController:store', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => trans('app.exception')]);
				}
			}
			return response()->json(['success' => false, 'errors' => $user->errors]);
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
		$user = Usuario::getPersonByUser($id);
		if(!$user instanceof Usuario){
			abort(404);
		}
        return view('users.detail', compact('user'));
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

    /**
     * Verify Email
     *
     * @return Response
     */
    public function verifyEmail(Request $request)
    {
        if ($request->ajax()) {
            try {
                if($request->has('email') && !empty($request->email))
                {
                    $user = Usuario::getUserMail($request->all());
                    if($user instanceof Usuario)
                    {
                        $lastname = '';
                        if($user->tipo_usuario == Usuario::typeUser('person')) {
                            $person = Persona::where('codigo_usuario', $user->codigo_usuario)->first();
                            $lastname = $person->primer_apellido_persona;
                        }

                        return response()->json(['success' => true, 'labelname' => $user->nombre_usuario, 'labellastname' => $lastname, 'codigo_usuario' => $user->codigo_usuario, 'correo_electronico' => $user->correo_electronico]);
                    }
                    return response()->json(['success' => false, 'errors' => 'El correo ingresado no es válido']);
                }
                return response()->json(['success' => false, 'errors' => 'email no válido']);
            }catch(\Exception $e){
                Log::error($e->getMessage());
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error ']);
            }
        }
        abort(404);
    }

    /*
     * Export data to excel
     *
     * @return Response
     */

    public function exportar(Request $request)
	{
		$usuarios = Usuario::getUsers( $request->all() )->get();

		// Prepare header
		$header = [];
        $header[] = 'Nombre';
		$header[] = 'Número de identificación';
		$header[] = 'Género';
		$header[] = 'Correo Electrónico';
		$header[] = 'Nick Name';
		$header[] = 'Fecha de Nacimiento';
		$header[] = 'Departamento';
		$header[] = 'Municipio';
		$header[] = 'Fecha Aceptación de Términos';
		$header[] = 'Teléfono';
		$header[] = 'Celular';
		$header[] = 'Dirección';

		$data = collect([]);
		foreach ($usuarios as $usuario)
		{
			unset($record);
            $record[] = $usuario->nombre_usuario;
			$record[] = $usuario->identificacion_usuario;
			$record[] = isset(Usuario::$gender[$usuario->genero_persona]) ? Usuario::$gender[$usuario->genero_persona]: '';
			$record[] = $usuario->correo_electronico;
            $record[] = $usuario->nickname_usuario;
			$record[] = $usuario->fecha_nacimiento_usuario;
			$record[] = $usuario->nombre_departamento;
			$record[] = $usuario->nombre_ciudad;
			$record[] = $usuario->fecha_aceptacion_terminos;
			$record[] = $usuario->telefono_usuario;
			$record[] = $usuario->movil_usuario;
			$record[] = $usuario->direccion_usuario;
			$data[] = $record;
		}

		Excel::create("Exportar Usuarios", function($excel) use($header, $data)
		{
			$excel->sheet('Exportar Usuarios', function($sheet) use($header, $data)
			{
				// Titles
				$sheet->appendRow($header);
				// Data
				$sheet->rows($data);
			});
		})->export('xlsx');
	}

	public function search(Request $request)
	{
		if($request->ajax()) {
			return Datatables::of(Usuario::getUsers( $request->all() ))->make(true);
		}
		abort(403);
	}
}
