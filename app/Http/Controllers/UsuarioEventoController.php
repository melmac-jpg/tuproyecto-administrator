<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Datatables, Log, DB;

use App\Models\Core\UsuarioEvento, App\Models\Core\Evento, App\Models\Seguridad\Usuario;

use App\Models\Bita\LogActivity;

class UsuarioEventoController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,evento/participante', ['except' => ['search']]);
        $this->middleware('ability:admin|super-admin,edit,evento/participante', ['only' => ['update']]);
    }

	/**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()){
			return Datatables::of( UsuarioEvento::usuariosEvento( $request->all() ) )->make(true);
		}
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
		if($request->ajax()){
			$userEvent = UsuarioEvento::find($request->codigo_usuario_evento);
			if(!$userEvent instanceof UsuarioEvento){
				abort(404);
			}

			$event = Evento::find($userEvent->codigo_evento);
			if(!$event instanceof Evento){
				abort(404);
			}

			$user = Usuario::select('usuario.codigo_usuario', 'nombre_usuario')
				->join('core.usuario_institucion', 'usuario.codigo_usuario', '=', 'usuario_institucion.codigo_usuario')
				->where('usuario_institucion.codigo_usuario_institucion', $userEvent->codigo_usuario_institucion)->first();
			if(!$user instanceof Usuario){
				abort(404);
			}

			DB::beginTransaction();
			try {
				$message = 'Se ha removido la asistencia correctamente!!';
				$log = 'activitylog.event.removed';

				$userEvent->asistencia_evento = $request->turn;
				$userEvent->save();

				if($userEvent->asistencia_evento == 'true'){
					$message = 'Se ha registrado la asistencia correctamente!!';
					$log = 'activitylog.event.attended';
				}

				activity()
					->performedOn($userEvent)
					->withProperties([
						'attributes' => [
							'title' => $event->nombre_evento,
							'user' => $user->nombre_usuario,
							'user_id' => $user->codigo_usuario
						] ])
					->log($log);

				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => $message]);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'UsuarioEvento:update', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
			}
		}
		abort(404);
	}
}
