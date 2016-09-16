<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use App\Models\Core\Convocatoria, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Seguridad\Usuario;

use Mail, DB, Log, Lang;

class FaseUsuarioController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if ($request->ajax()) {
            if($request->has('program')) {
                $program = Convocatoria::find($request->program);
                if(!$program instanceof Convocatoria) {
                    abort(404);
                }
                return response()->json(RegistroFaseUsuario::getParticipants($program));
            }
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
     * send email from user program.
     */
    public function sendMail(Request $request)
    {
        // return response()->json(['success' => false]);
        if ($request->ajax()) {
            try {
                Mail::send('emails.program.notification', $request->all(), function($msj) use($request){
                    $msj->subject('mail de participation');
                    $msj->to($request->correo);
                    $msj->attach('http://static.tuproyecto.com/documents/2016/4/.Solicitud_Retiro_Virtual_Manuapdf');
                }); 

                return response()->json(['success' => true, 'message' => 'Mensaje enviado']);
            }catch(\Exception $e){
                DB::rollback();
                Log::error($e->getMessage());
                return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de enviar el mail']);
            }
        }
        abort(404);
    }
}
