<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, App, TuProyecto;

use App\Models\Core\UsuarioEncuesta, App\Models\Seguridad\Usuario;

class RespuestaController extends Controller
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
     * Export the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
	public function exportar($id)
	{
		// Decrypt src-params
		list($usuario_encuesta) = TuProyecto::decryptSrcParams($id);
		if(!$usuario_encuesta || !is_numeric($usuario_encuesta)) {
			abort(403);
		}

		$query = UsuarioEncuesta::query();
		$query->select('usuario.nombre_usuario', 'usuario.imagen_usuario', 'usuario.biografia_usuario', 'nombre_categoria_proyecto', DB::raw("COALESCE(initcap(ciudad.nombre_ciudad), '') as nombre_ciudad"),
			DB::raw("COALESCE(initcap(ciudad.distrito_ciudad), '') as distrito_ciudad"),
			DB::raw("(CASE WHEN founder.tipo_usuario = ".Usuario::typeUser('person')." THEN (trim(founder.nombre_usuario) || ' ' || trim(personaf.primer_apellido_persona) || ' ' || trim(personaf.segundo_apellido_persona)) ELSE founder.nombre_usuario END) as nombre_founder"),
			DB::raw("trim(initcap(ciudadf.nombre_ciudad)) as ciudad_founder"),
			DB::raw("COALESCE(initcap(ciudadf.distrito_ciudad), '') as distrito_ciudad_founder")
		);
		$query->join('seguridad.usuario', 'usuario_encuesta.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->join('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
		$query->join('core.usuario_institucion', 'usuario.codigo_usuario', '=', 'usuario_institucion.codigo_usuario');
		$query->join('core.dato_entidad', 'usuario_institucion.codigo_usuario_institucion', '=', 'dato_entidad.codigo_usuario_institucion');
		$query->join('core.categoria_proyecto', 'dato_entidad.codigo_categoria_proyecto', '=', 'categoria_proyecto.codigo_categoria_proyecto');
		$query->leftjoin('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');

		$query->join('seguridad.usuario as founder', 'entidad.seg_codigo_usuario', '=', 'founder.codigo_usuario');
		$query->leftjoin('core.ciudad as ciudadf', 'founder.codigo_ciudad', '=', 'ciudadf.codigo_ciudad');
		$query->leftjoin('core.pais as paisf', 'ciudadf.codigo_pais', '=', 'paisf.codigo_pais');
		$query->leftjoin('core.persona as personaf', 'personaf.codigo_usuario', '=', 'founder.codigo_usuario');

		$query->where('codigo_usuario_encuesta', '=', $usuario_encuesta);
		$dataAll = $query->first();
// return $dataAll;
        // File data
        $data['data'] = $dataAll;
        $data['title'] = "Resultado postulación";
        $data['type'] = 'PDF';

        // File save
        $pdf = App::make('dompdf.wrapper');
		$pdf->loadHTML(view('reports.marketplace.innpulsa.resultadopostulacion', $data));
		return $pdf->stream(sprintf('%s.pdf', 'Resultado postulación'));
	}
}
