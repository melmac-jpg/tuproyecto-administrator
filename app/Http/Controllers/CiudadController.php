<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;
use DB, Lang, App, Log, View, Auth, Input;
use App\Models\Core\Ciudad, App\Models\Core\Estado;

class CiudadController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->ajax()){
			$formatted = [];

			if(empty($request->q) && empty($request->id)) {
				return \Response::json([]);
			}

			$query = Ciudad::query();
            $query->select('codigo_ciudad as key', DB::raw("trim(initcap(nombre_ciudad) || ' - ' || COALESCE(initcap(distrito_ciudad), '') || ' - ' || COALESCE(pais.codigo_pais, '')) as value"));
            $query->join('core.pais', 'ciudad.codigo_pais', '=', 'pais.codigo_pais');

            $query->join('core.pais_institucion', function($join) {
                $join->on('pais.codigo_pais', '=', 'pais_institucion.codigo_pais')
                    ->where('pais_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                    ->where('pais_institucion.codigo_estado', '=', Estado::getState('active'));
            });

			if($request->has('id')){
				$query->where("ciudad.codigo_ciudad", "=", $request->id);
			}

			if($request->has('q')){
				$query->whereRaw("nombre_ciudad ilike '%".$request->q."%'");
				$query->orWhereRaw("distrito_ciudad ilike '%".$request->q."%'");
			}

            $query->where('ciudad.codigo_estado', '=', Estado::getState('active'));
            $query->whereNotNull('distrito_ciudad');
            $query->whereRaw("distrito_ciudad != ''");

            $query->orderby('distrito_ciudad','asc');
            $query->orderby('nombre_ciudad','asc');
            $datos = $query->get();

	        foreach ($datos as $data) {
	            $formatted[] = ['id' => $data->key, 'text' => $data->value];
	        }

	        return \Response::json($formatted);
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
