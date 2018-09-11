<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Lang, App, Log, Input, Excel, Datatables;

use App\Models\Core\Persona, App\Models\Seguridad\Usuario;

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
