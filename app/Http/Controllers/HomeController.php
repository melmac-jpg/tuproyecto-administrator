<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Param\Dashboard;

use App\Events\Notification;

class HomeController extends Controller
{
    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->middleware('auth');
    }

    /**
     * Show the application dashboard.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        // Broadcasting event
        // event(new Notification([
        //     'title' => 'Enviada desde admin',
        //     'content' => 'Contenidooooooo',
        //     // 'url' => $url,
        //     'receivedBy' => 82737,
        //     // 'type' => MDBNotificacion::getType('like'),
        //     // 'module' => $model->id_recurso,
        //     // 'resource' => $model->codigo_recurso_modulo
        // ]));
    
		if($request->ajax()){
			return response()->json( Dashboard::data( $request->all() ) );
		}
        return view('dashboard.index');
    }
}
