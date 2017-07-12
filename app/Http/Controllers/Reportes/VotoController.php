<?php

namespace App\Http\Controllers\Reportes;

use Illuminate\Http\Request;

use DB, Excel;
use App\Http\Requests;
use App\Http\Controllers\Controller;

use App\Models\Core\Convocatoria, App\Models\Seguridad\Usuario, App\Models\Core\Estado, App\Models\Core\RegistroConvocatoria;

class VotoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return view('reports.program.votos.index');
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
		if($request->has('convocatoria')) {

			$query = RegistroConvocatoria::query();
			$query->select(DB::raw("(CASE usuario.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE usuario.nombre_usuario END) as nombre_proyecto"), 'cargo_entidad', 'contador_like', 'numero_registro_convocatoria');
			$query->leftjoin('seguridad.usuario', 'registro_convocatoria.codigo_usuario', '=', 'usuario.codigo_usuario');
			$query->leftjoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');
			$query->leftjoin('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');

			$query->where('registro_convocatoria.codigo_convocatoria', $request->convocatoria);
			$query->where('registro_convocatoria.codigo_estado', Estado::getState('active'));

			$query->orderby('numero_registro_convocatoria', 'asc');
			$data = $query->get();

			$header = [];
			$header[] = 'Registro convocatoria';
			$header[] = 'Proyecto';
			$header[] = 'Institución educativa';
			$header[] = 'Número de votos';

			$datos = collect([]);
			foreach($data as $value){

				unset($record);
				$record[] = $value->numero_registro_convocatoria;
				$record[] = $value->nombre_proyecto;
				$record[] = $value->cargo_entidad;
				$record[] = $value->contador_like;

				$datos[] = $record;
			}

			Excel::create("votos", function($excel) use($header, $datos)
			{
				$excel->sheet('Votos', function($sheet) use($header, $datos)
				{
					// Titles
					$sheet->appendRow($header);
					// Auto Filters
					$sheet->setAutoFilter();
					// Data
					$sheet->rows($datos);
				});
			})->export('xlsx');
		}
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
