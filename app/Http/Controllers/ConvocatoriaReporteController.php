<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Custom\Innpulsa;
use TuProyecto;
use DB, Lang, App, Log, SendEmail;

use App\Models\Core\Convocatoria, App\Models\Core\OrientacionConvocatoria, App\Models\Core\RespuestaEncuesta, App\Models\Core\SectorInteres, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\Fase;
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
            
            // Decrypt src-params
            list($codigo_usuario) = TuProyecto::decryptSrcParams($request->u);
            if(!$codigo_usuario || !is_numeric($codigo_usuario)) {
                abort(403);
            }

            switch ($program->codigo_orientacion_convocatoria) {
                case OrientacionConvocatoria::getOrientation('entity') :
                    $user = Usuario::getUserByEntity($codigo_usuario);
                break;

                case OrientacionConvocatoria::getOrientation('user') :
                    $user = Usuario::getPersonByUser($codigo_usuario);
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

            return $pdf->download(sprintf('%s_%s_%s.pdf', 'autodiagnostico', $codigo_usuario, date('Y_m_d')));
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
        if ($request->ajax()) {
            try {

                // Decrypt src-params
                list($codigo_usuario) = TuProyecto::decryptSrcParams($request->codigo_usuario);
                if(!$codigo_usuario || !is_numeric($codigo_usuario)) {
                    abort(403);
                }
                $userProject = Usuario::find($codigo_usuario);
                if(!$userProject instanceof Usuario) { 
                    abort(404);
                }

                // Decrypt src-params
                list($codigo_fase) = TuProyecto::decryptSrcParams($request->codigo_fase);
                if(!$codigo_fase || !is_numeric($codigo_fase)) {
                    abort(403);
                }

                $phase = Fase::find($codigo_fase);
                if(!$phase instanceof Fase) { 
                    abort(404);
                }

                // Mail notification
                $user = Usuario::getUserMail($request->correo);
                if(!$user instanceof Usuario) {
                    abort(404);
                }

                // Set turn on-off
                $registro = RegistroFaseUsuario::where('codigo_usuario', '=', $userProject->codigo_usuario)->where('codigo_fase', '=', $phase->codigo_fase)->where('codigo_estado', '=', Estado::getState('active'))->update(['visualizacion_usuario' => $request->turn]);

                if($request->turn){ 
                    $data = [];
                    $data['_template'] = 'emails.program.notification';
                    $data['_subject'] = 'Notificacion'; 
                    // Data Template
                    $data['comment'] = 'Puedes visualizar la información de la convocatoria en la que aplicaste';
                    $data['_to'] = $user->correo_electronico;
                    $data['_to_name'] = $user->nombre_usuario;
                    $data['_inst'] = session('institution')->codigo_institucion;
                    SendEmail::notification($data);
                } 

                return response()->json(['success' => true, 'message' => 'Cambiando visualización', 'visualizacion_usuario' => $request->turn]);
            }catch(\Exception $e){
                DB::rollback();
                Log::error(sprintf('%s:%s', 'Email reporte notification', $e->getMessage()));
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de enviar el mail']);
            }
        }
        abort(404);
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
