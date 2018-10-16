<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Log, Auth;

use App\Models\Seguridad\Modulo, App\Models\Core\Muro, App\Models\Core\MuroInstitucion, App\Models\Core\Estado, App\Models\Aprende\Curso, App\Models\Aprende\TipoCurso, App\Models\Aprende\OrientacionCurso, App\Models\Core\Contenido, App\Models\Core\Convocatoria, App\Models\Core\Evento, App\Models\Core\TipoContenido, App\Models\Core\Notificacion;

class NotificacionOutputController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,notificacion/output');
        $this->middleware('ability:admin|super-admin,create,notificacion/output', ['only' => ['create', 'store']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
		return view('notification.output.index');
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        $types = Notificacion::$type;
        $modules = Modulo::getModules([], [Modulo::getModule('calendar'), Modulo::getModule('blog'), Modulo::getModule('learn'), Modulo::getModule('program')], $filter = null);
        return view('notification.output.create-edit', compact('modules', 'types'));
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        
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
