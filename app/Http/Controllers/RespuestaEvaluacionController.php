<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use TuProyecto;
use Custom\Innpulsa;

class RespuestaEvaluacionController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        dd('Entry Index function');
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
        // Decrypt src-params
        list($codigo_usuario_encuesta) = TuProyecto::decryptSrcParams($id);
        if(!$codigo_usuario_encuesta || !is_numeric($codigo_usuario_encuesta)) {
            return response()->json(['success' => false, 'errors' => 'That code is not number']);
        }

        list($codigo_registro_fase_usuario) = TuProyecto::decryptSrcParams($request->register);
        if(!$codigo_registro_fase_usuario || !is_numeric($codigo_registro_fase_usuario)) {
            return response()->json(['success' => false, 'errors' => 'That code is not number']);
        }

        $program = $request->program;

        // Innovacion
        $propiedad_innovacion = Innpulsa::getResponseEvaluationAldea20__three__moment__innovacion($codigo_usuario_encuesta, 'propiedad');
        $motivo_innovacion = Innpulsa::getResponseEvaluationAldea20__three__moment__innovacion($codigo_usuario_encuesta, 'motivo');
        $tipo_innovacion = Innpulsa::getResponseEvaluationAldea20__three__moment__innovacion($codigo_usuario_encuesta, 'tipo');
        $calificacion_innovacion = Innpulsa::Calificacion__Aldea20__three_moment__innovacion($codigo_registro_fase_usuario);
        $total_calification = 0;

        // Escalabilidad

        $idioma_escalabilidad = Innpulsa::getResponseEvaluationAldea20__three__moment__escalabilidad($codigo_usuario_encuesta, 'idioma');
        $metas_escalabilidad = Innpulsa::getResponseEvaluationAldea20__three__moment__escalabilidad($codigo_usuario_encuesta, 'metas');

        // Traccion

        $alcance_traccion = Innpulsa::getResponseEvaluationAldea20__three__moment__traccion($codigo_usuario_encuesta, 'alcance');
        $cuentas_traccion = Innpulsa::getResponseEvaluationAldea20__three__moment__traccion($codigo_usuario_encuesta, 'cuentas');
        $estados_traccion = Innpulsa::getResponseEvaluationAldea20__three__moment__traccion($codigo_usuario_encuesta, 'estados');
        dd($estados_traccion);

        return view('program.response.evaluation',
        compact(
            'propiedad_innovacion', 'motivo_innovacion', 'tipo_innovacion', 'calificacion_innovacion', 'program', 'total_calification',
            'idioma_escalabilidad', 'metas_escalabilidad'
        ));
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
