<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Custom\Innpulsa;

use DB, Lang, App, Log, SendEmail;

use App\Models\Core\Convocatoria, App\Models\Core\OrientacionConvocatoria, App\Models\Core\RespuestaEncuesta, App\Models\Core\SectorInteres;
use App\Models\Seguridad\Usuario;
use App\Models\Param\Institucion;

class ConvocatoriaReporteController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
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
                    $pdf->loadHTML(view('reports.program.innpulsa.application', $data)->render());
                break;

                default:
                    $pdf->loadHTML(view('reports.program.application', $data)->render());
                break;
            }

            return $pdf->download(sprintf('%s_%s_%s.pdf', 'autodiagnostico', $request->u, date('Y_m_d')));
        }
        abort(404);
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
        if ($request->ajax()) {
            try {
                // Mail notification
                $user = Usuario::getUserMail($request->correo);
                if(!$user instanceof Usuario) {
                    abort(404);
                }

                $data = [];
                $data['_template'] = 'emails.program.notification';
                $data['_subject'] = 'Notificacion'; 
                // Data Template
                $data['comment'] = $request->mensaje;
                $data['_to'] = $user->correo_electronico;
                $data['_to_name'] = $user->nombre_usuario;
                $data['_inst'] = session('institution')->codigo_institucion;
                $data['_attach'] = ['http://static.tuproyecto.com/documents/2016/4/.Solicitud_Retiro_Virtual_Manuapdf','http://static.tuproyecto.com/documents/2016/4/.Solicitud_Retiro_Virtual_Manuapdf'];
                SendEmail::notification($data);

                return response()->json(['success' => true, 'message' => 'Mensaje enviado']);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Email reporte notification', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de enviar el mail']);
            }
        }
        abort(404);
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
