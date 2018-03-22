<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, App, TuProyecto;

use App\Models\Core\Encuesta, App\Models\Core\UsuarioEncuesta, App\Models\Core\RespuestaEncuesta, App\Models\Seguridad\Usuario, App\Models\Core\Estado, Custom\Innpulsa, App\Models\Core\Ciudad, App\Models\Core\SectorInteres, App\Models\Core\NivelEducacion;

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
	 * @param  \GuzzleHttp\Client  $client
     */
	public function exportar($id)
	{
		// Decrypt src-params
		list($usuario_encuesta) = TuProyecto::decryptSrcParams($id);
		if(!$usuario_encuesta || !is_numeric($usuario_encuesta)) {
			abort(403);
		}

		$userSurvey = UsuarioEncuesta::find($usuario_encuesta);
		if(!$userSurvey instanceof UsuarioEncuesta){
            abort(404);
		}

        // Preparar preguntas
        $survey = Encuesta::find($userSurvey->codigo_encuesta);
        if(!$survey instanceof Encuesta){
            abort(404);
        }

        // Answers
        $query = RespuestaEncuesta::query();
        $query->select('respuesta_encuesta.*', 'texto_opcion_encuesta','puntaje_opcion_encuesta', 'pregunta_encuesta.codigo_pregunta_encuesta', 'pregunta_encuesta.codigo_pregunta_encuesta', 'tipo_pregunta_encuesta', 'codigo_usuario_encuesta');
        $query->join('core.pregunta_encuesta', 'respuesta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
        $query->leftjoin('core.opcion_encuesta','respuesta_encuesta.codigo_opcion_encuesta','=','opcion_encuesta.codigo_opcion_encuesta');
        $query->where('respuesta_encuesta.codigo_usuario_encuesta', $userSurvey->codigo_usuario_encuesta);
        $query->where('respuesta_encuesta.codigo_estado', Estado::getState('active'));
        $answers = $query->get();

        // Questions
        $query = $survey->questions();
        $query->select('pregunta_encuesta.*', 'ver_preg_encuesta.numero_pregunta_version as numero_pregunta_encuesta', 'pregunta.cor_codigo_pregunta_encuesta as pregunta_padre', 'pregunta.codigo_opcion_encuesta', 'ver_preg_encuesta.clase_pregunta_encuesta', 'pregunta.codigo_subpregunta_encuesta', 'pregunta.orden_subpregunta_encuesta');
        $query->join('core.ver_preg_encuesta', 'pregunta_encuesta.codigo_pregunta_encuesta', '=', 'ver_preg_encuesta.codigo_pregunta_encuesta');
        $query->leftJoin('core.subpregunta_encuesta as pregunta', function($join) {
            $join->on('pregunta.codigo_pregunta_encuesta', '=', 'pregunta_encuesta.codigo_pregunta_encuesta');
            $join->on('pregunta.codigo_version_encuesta', '=', 'ver_preg_encuesta.codigo_version_encuesta');
            $join->where('pregunta.codigo_estado', '=', Estado::getState('active'));
        });

        $query->where('pregunta_encuesta.codigo_estado', Estado::getState('active'));
        $query->where('ver_preg_encuesta.codigo_estado', Estado::getState('active'));
        $query->where('ver_preg_encuesta.codigo_version_encuesta', $userSurvey->codigo_version_encuesta);
        $query->orderBy('ver_preg_encuesta.numero_pregunta_version', 'asc');
        $query->orderBy('pregunta.orden_subpregunta_encuesta', 'asc');
        $query->orderBy('pregunta_encuesta.codigo_pregunta_encuesta', 'asc');
        $questions = $query->get();

        // Groups
        $groupings = $survey->groups()->select('codigo_grupo_pregunta_encuesta', 'nombre_grupo_pregunta_encuesta', 'desc_grupo_pregunta_encuesta', 'pagina_grupo_pregunta')->orderBy('pagina_grupo_pregunta', 'asc')->orderBy('codigo_grupo_pregunta_encuesta', 'asc')->get();

        // Preparar ciudades
        $cities = [];
        $citys = Ciudad::select('ciudad.*')->where('ciudad.codigo_estado', Estado::getState('active'))->get();
        foreach ($citys as $city) {
            $cities["{$city->codigo_ciudad}"] = $city;
        }

        // Preparar sectores
        $sectors = SectorInteres::lists('nombre_sector_interes', 'codigo_sector_interes')->toArray();
        
        // Preparar Nivel de educación
        $levels = NivelEducacion::lists('nombre_nivel_educacion', 'codigo_nivel_educacion')->toArray();

		$pdf = App::make('dompdf.wrapper');
		switch ($userSurvey->id_recurso) {
			case Innpulsa::$challenge_reto1:
				$pdf = Innpulsa::report($survey, $userSurvey, $questions, $answers, $groupings, $cities, $sectors, $levels);
			default:
				break;
		}

		return $pdf->stream(sprintf('%s_%s.pdf', 'resultado_postulacion', date('YmdHms')));
	}
}
