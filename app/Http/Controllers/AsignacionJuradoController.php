<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;
use Illuminate\Support\Collection as Collection;

use Excel;
use DB, Lang, App, Log, SendEmail, Response, Input;

use App\Models\Core\EvaluacionEmprendimiento, App\Models\Core\AsignacionJurado, App\Models\Core\Estado;
use App\Models\Seguridad\Usuario;

class AsignacionJuradoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if ($request->ajax()) {
            if($request->has('evaluation')) {
                $evaluation = EvaluacionEmprendimiento::find($request->evaluation);
                if(!$evaluation instanceof EvaluacionEmprendimiento) {
                    abort(404);
                }
                return response()->json(AsignacionJurado::getAssignments($evaluation));
            }else{
                return response()->json(AsignacionJurado::getAssignmentsList());
            }
        }
        return view('evaluation.main');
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
     * Export pdf the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function exportar(Request $request)
    {
        if($request->has('evaluation'))
        {
            $query = AsignacionJurado::query();
            $query->select('asignacion_jurado.codigo_asignacion_jurado','asignacion_jurado.codigo_usuario as owner', 'fecha_asignacion_jurado', 'registro_fase_usuario.codigo_fase','fase.codigo_evaluacion_emprendimiento', 'asignacion_jurado.codigo_registro_fase_usuario', 'fase.url_fase', 'fase.nombre_fase', DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
                // Project data
                DB::raw("usuario.nombre_usuario as nombre_usuario_proyecto"), DB::raw('(CASE  WHEN codigo_resultado_evaluacion IS NULL THEN false ELSE true END) as evaluation'), 'resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion', 'resultado_evaluacion_emprendimiento.hora_resultado_evaluacion','person.correo_electronico'
            );

            // User project
            $query->join('core.registro_fase_usuario', 'asignacion_jurado.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');

            $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
            $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
            $query->leftJoin('core.persona', 'asignacion_jurado.codigo_usuario', '=', 'persona.codigo_usuario');
            $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
            
            $query->join('core.entidad', 'registro_fase_usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
            $query->join('seguridad.usuario as person', 'asignacion_jurado.codigo_usuario', '=', 'person.codigo_usuario');

            // User institution
            $query->join('core.usuario_institucion', function($join) {
                $join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                    ->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                    ->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
            });

            // Get Results Evaluation
            $query->leftjoin('core.resultado_evaluacion_emprendimiento', function($join) use($request){
                $join->on('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento')
                    ->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
                    ->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=',  $request->evaluation);
            });
            
            if($request->has('evaluated')){
                if(Input::get('evaluated') == AsignacionJurado::getEvaluated('evaluated')){
                    $query->whereNotNull('codigo_resultado_evaluacion');
                }
                if(Input::get('evaluated') == AsignacionJurado::getEvaluated('notevaluated')){
                    $query->whereNull('codigo_resultado_evaluacion');
                }
            }

            if($request->has('email')){
            $email = Input::get('email');
                $query->whereRaw("trim(lower(person.correo_electronico)) = trim(lower('$email'))");
            }

            if($request->has('emprendimiento')) {
                $query->whereRaw("usuario.nombre_usuario ilike '%".Input::get('emprendimiento')."%'");
            }

            $query->where('fase.codigo_evaluacion_emprendimiento', $request->evaluation);
            $query->whereIn('asignacion_jurado.codigo_estado', [Estado::getState('active'), Estado::getState('evaluated')]);
            // $usuarios = $query->limit(5)->get();
            $usuarios = $query->get();

            // Prepare header
            $header = [];
            $header[] = 'Número';
            $header[] = 'Emprendimiento';
            $header[] = 'Evaluador';
            $header[] = 'Correo electronico';
            $header[] = 'Fecha asignación';
            $header[] = 'Fecha evaluador';

            $item = 1;
            $data = collect([]);
            foreach ($usuarios as $usuario)
            {
                unset($record);
                $record[] = $item;
                $record[] = $usuario->nombre_usuario_proyecto;
                $record[] = $usuario->nombre_usuario;
                $record[] = $usuario->correo_electronico;
                $record[] = $usuario->fecha_asignacion_jurado;
                $record[] = $usuario->fecha_resultado_evaluacion.' '.$usuario->hora_resultado_evaluacion;
                $data[] = $record;

                $item++;
            }

            Excel::create("Asignamientos", function($excel) use($header, $data)
            {
                $excel->sheet('Asignamientos', function($sheet) use($header, $data)
                {
                    // Titles
                    $sheet->appendRow($header);
                    // Auto Filters
                    $sheet->setAutoFilter($range = false);
                    // Data
                    $sheet->rows($data);
                });
            })->export('xlsx');
        }
        abort(500);
    }
}
