<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use TuProyecto, Auth;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use App\Models\Core\RespuestaEncuesta, App\Models\Core\Encuesta, App\Models\Core\Estado, App\Models\Seguridad\Usuario, App\Models\Core\PreguntaEncuesta;

class EncuestaController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
		//
	}

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()){
			if($request->has('id')){
				return response()->json( Encuesta::select('codigo_encuesta as id', 'nombre_encuesta as text')->where('codigo_encuesta', $request->id)->get());
			}
			return response()->json( Encuesta::getSurveys() );
		}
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
