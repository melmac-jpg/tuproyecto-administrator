<?php

namespace App\Http\Controllers\Reportes;

use Illuminate\Http\Request;

use DB, Excel;
use App\Http\Requests;
use App\Http\Controllers\Controller;

use App\Models\Core\UsuarioEncuesta, App\Models\Seguridad\Usuario, App\Models\Core\Estado, App\Models\Core\Convocatoria, App\Models\Core\Encuesta, App\Models\Core\RespuestaEncuesta, App\Models\Core\Ciudad, App\Models\Core\SectorInteres, App\Models\Core\NivelEducacion, App\Models\Seguridad\Modulo;

class SeguimientoConvocatoriaController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        return view('reports.program.seguimiento.index');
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
			$matriz = [];
			$program = Convocatoria::find($request->convocatoria);
			if(!$program instanceof Convocatoria){
				abort(404);
			}

			// Preparar preguntas
			$survey = Encuesta::find($program->codigo_encuesta);
			if(!$survey instanceof Encuesta){
				abort(404);
			}

			$cities = [];
			$citys = Ciudad::select('ciudad.*')->where('ciudad.codigo_estado', Estado::getState('active'))->get();
			foreach ($citys as $city) {
				 $cities["{$city->codigo_ciudad}"] = $city;
			}

			// Preparar sectores
			$sectors = SectorInteres::lists('nombre_sector_interes', 'codigo_sector_interes')->toArray();

			// Preparar Nivel de educación
			$levels = NivelEducacion::lists('nombre_nivel_educacion', 'codigo_nivel_educacion')->toArray();

			$query = $survey->questions();
			$query->select('pregunta_encuesta.*', 'pregunta.cor_codigo_pregunta_encuesta as pregunta_padre', 'pregunta.codigo_opcion_encuesta');
			$query->leftJoin('core.grupo_pregunta_encuesta', 'pregunta_encuesta.codigo_grupo_pregunta_encuesta', '=', 'grupo_pregunta_encuesta.codigo_grupo_pregunta_encuesta');
			$query->leftJoin(DB::raw('(SELECT * FROM core.subpregunta_encuesta ORDER BY codigo_version_encuesta DESC LIMIT 1) AS pregunta'), function($join)
	        {
            	$join->on('pregunta_encuesta.codigo_pregunta_encuesta', '=', 'pregunta.codigo_pregunta_encuesta');
	        });
			$query->where('pregunta_encuesta.codigo_estado', Estado::getState('active'));
			$query->where('pregunta_encuesta.visibilidad_pregunta_encuesta', true);
			$query->orderBy('grupo_pregunta_encuesta.pagina_grupo_pregunta', 'asc');
			$query->orderBy('pregunta_encuesta.numero_pregunta_encuesta', 'asc');
			$query->orderBy('pregunta_encuesta.codigo_pregunta_encuesta', 'asc');
			$arQuestions = $query->get();

			$query = UsuarioEncuesta::query();
			$query->select('usuario_encuesta.codigo_usuario_encuesta', 'numero_registro_convocatoria', 'fecha_registro_convocatoria', 'hora_registro_convocatoria', DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"), DB::raw("trim(initcap(nombre_ciudad)) as nombre_ciudad"), DB::raw("person.correo_electronico"), 'entity.nombre_usuario as nombre_entidad', 'person.correo_electronico as correo_electronico', 'genero_persona',
				DB::raw("trim(initcap(nombre_ciudad) || ' - ' || COALESCE(initcap(distrito_ciudad), '') || ' - ' || COALESCE(pais.codigo_pais, '')) as nombre_ciudad"));

			// Get users
			$query->join('seguridad.usuario as entity', 'usuario_encuesta.codigo_usuario', '=', 'entity.codigo_usuario');
			$query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
			$query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
			$query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
			$query->leftJoin('core.ciudad', 'person.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
			$query->leftJoin('core.pais', 'ciudad.codigo_pais', '=', 'pais.codigo_pais');
            $query->leftJoin('core.registro_convocatoria', function($join) {
                $join->on('registro_convocatoria.codigo_convocatoria', '=', 'usuario_encuesta.id_recurso');
                $join->on('registro_convocatoria.codigo_usuario', '=', 'usuario_encuesta.codigo_usuario');
                $join->on('registro_convocatoria.codigo_usuario_encuesta', '=', 'usuario_encuesta.codigo_usuario_encuesta');
            });

			$query->where('codigo_encuesta', '=', $survey->codigo_encuesta);
			$query->where('id_recurso', '=', $program->codigo_convocatoria);
			$query->where('codigo_modulo', '=', Modulo::getModule('calls'));
			$query->where(function($query)
        	{
				$query->whereNull('registro_convocatoria.codigo_estado');
				$query->orWhere('registro_convocatoria.codigo_estado', Estado::getState('active'));
    		});
			$query->orderBy('numero_registro_convocatoria', 'asc');
			$usuarios = $query->get();

			// Prepare header
			$header = [];
			$header[] = 'Aplicación';
			$header[] = 'Email';
			$header[] = 'Usuario';
			$header[] = 'Genero';
			$header[] = 'Proyecto';
			$header[] = 'Fecha registro';

			$result = RespuestaEncuesta::buildReportHeaders($arQuestions, $header, $matriz);

			$header = $result->header;
			$matriz = $result->matriz;

			// Preparar answers
			$answers = RespuestaEncuesta::buildReportAnswers($usuarios->pluck('codigo_usuario_encuesta')->all());
			//Prepare data
			$data = collect([]);
			foreach ($usuarios as $register)
			{
				unset($record);
				$record[] = $register->numero_registro_convocatoria;
				$record[] = $register->correo_electronico;
				$record[] = $register->nombre_usuario;
				$record[] =  isset(Usuario::$gender[$register->genero_persona]) ? Usuario::$gender[$register->genero_persona]: '';
				$record[] = $register->nombre_entidad;
				$record[] = "$register->fecha_registro_convocatoria $register->hora_registro_convocatoria";

				// Prepare survey answers
				$record = RespuestaEncuesta::buildAnswers($arQuestions, $answers, $matriz, $cities, $sectors, $levels, $register->codigo_usuario_encuesta, $record);

				$data[] = $record;
			}

			// dd($data);
			Excel::create("Aplicaciones", function($excel) use($header, $data)
			{
				$excel->sheet('Aplicaciones', function($sheet) use($header, $data)
				{
					// Titles
					$sheet->appendRow($header);
					// Auto Filters
					$sheet->setAutoFilter();
					// Data
					$sheet->rows($data);
				});
			})->export('xlsx');
		}
        return back();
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
