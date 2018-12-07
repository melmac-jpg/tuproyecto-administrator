<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Datatables;

use App\Models\Core\UsuarioEvento;

class UsuarioEventoController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,evento/participante', ['except' => ['search']]);
        $this->middleware('ability:admin|super-admin,edit,evento/participante', ['only' => ['update']]);
    }

	/**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()){
			return Datatables::of( UsuarioEvento::usuariosEvento( $request->all() ) )->make(true);
		}
	}
}
