<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Custom\Innpulsa;

use DB, Lang, App, Log;

use App\Models\Core\Convocatoria, App\Models\Core\Estado, App\Models\Core\OrientacionConvocatoria, App\Models\Core\RespuestaEncuesta, App\Models\Core\SectorInteres;
use App\Models\Seguridad\Usuario;
use App\Models\Param\Institucion;


class ConvocatoriaController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {
            return response()->json(Convocatoria::getDataCalls($request->type));
        }
        return view('program.main');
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
        $program = Convocatoria::find($id);
        if(!$program instanceof Convocatoria) {
            abort(404);
        }

        if ($request->ajax()) {
            $response = Convocatoria::buildCall($program);
            return response()->json($response);
        }
        return view('program.main');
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
     * Display a report of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function report(Request $request)
    {
        if($request->has('c') && $request->has('u'))
        {
            $program = Convocatoria::findOrfail($request->c);
            
            // User
            $user = null;
            switch ($program->codigo_orientacion_convocatoria) {
                case OrientacionConvocatoria::getOrientation('entity') :
                    $user = Usuario::getUserByEntity($request->u);
                break;

                case OrientacionConvocatoria::getOrientation('user') :
                    $user = Usuario::getPersonByUser($request->u);
                break;
            }
            if(!$user instanceof Usuario){
                abort(404);
            }

            $pdf = App::make('dompdf.wrapper');
            $pdf->setPaper('A4', 'letter')->setWarnings(false);

            $data = [];
            $data['title'] = 'Resultados';            
            $data['answers'] = RespuestaEncuesta::getUserResponseSurvey($user->codigo_usuario, $program->codigo_encuesta);
            $data['user'] = $user;

            switch ($program->codigo_convocatoria) {
                case Innpulsa::$challenge_reto1:
                    $data['title'] = 'Resultados Autodiagnóstico';
                    $pdf->loadHTML(View::make('reports.program.innpulsa.application', $data)->render());
                break;

                default:
                    $pdf->loadHTML(View::make('reports.program.application', $data)->render());
                break;
            }

            return $pdf->download(sprintf('%s_%s_%s.pdf', 'autodiagnostico', $request->u, date('Y_m_d')));
        }
        abort(404);
    }
}
