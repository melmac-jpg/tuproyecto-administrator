<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Lang, App, Log;

use App\Models\Core\Persona;
use App\Models\Seguridad\Usuario;

class UsuarioController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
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

    /**
     * Verify Email
     *
     * @return Response
     */
    public function verifyEmail(Request $request)
    {
        if ($request->ajax()) {
            try {
                if($request->has('email'))
                {
                    $user = Usuario::getUserMail($request->get('email'));
                    if($user instanceof Usuario)
                    {
                        $lastname = '';
                        if($user->tipo_usuario == Usuario::typeUser('person')) {
                            $person = Persona::where('codigo_usuario', $user->codigo_usuario)->first();
                            $lastname = $person->primer_apellido_persona;
                        }

                        return response()->json(['success' => true, 'labelname' => $user->nombre_usuario, 'labellastname' => $lastname, 'codigo_usuario' => $user->codigo_usuario]);
                    }
                    return response()->json(['success' => false]);
                }
                return response()->json(['success' => false, 'errors' => 'email no valido']);
            }catch(\Exception $e){
                Log::error($e->getMessage());
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error ']);
            }
        }
        abort(404);
    }
}
