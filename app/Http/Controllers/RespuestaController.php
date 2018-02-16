<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, App, TuProyecto;

use App\Models\Core\Encuesta, App\Models\Core\UsuarioEncuesta, App\Models\Core\RespuestaEncuesta, App\Models\Seguridad\Usuario, App\Models\Core\Estado, Custom\Innpulsa;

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
			throw new Exception("No hay registros asociados con {$usuario_encuesta}");
		}

		$pdf = App::make('dompdf.wrapper');
		switch ($userSurvey->id_recurso) {
			case Innpulsa::$challenge_reto1:
				$pdf = Innpulsa::report($userSurvey);

			default:
				break;
		}

		return $pdf->stream(sprintf('%s_%s.pdf', 'resultado_postulacion', date('YmdHms')));
	}
}
