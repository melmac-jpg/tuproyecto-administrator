<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Datatables, Log, DB;

use App\Models\Core\UsuarioEvento;

class UsuarioEventoController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        // $this->middleware('ability:admin|super-admin,view,evento', ['except' => ['search']]);
        // $this->middleware('ability:admin|super-admin,create,evento', ['only' => ['create', 'store']]);
        // $this->middleware('ability:admin|super-admin,edit,evento', ['only' => ['edit', 'update']]);
        // $this->middleware('ability:admin|super-admin,remove,evento', ['only' => ['destroy']]);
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

			DB::beginTransaction();
			try {
				$message = 'Se ha removido la asistencia correctamente!!';

				$userEvent->asistencia_evento = $request->turn;
				$userEvent->save();

				if($userEvent->asistencia_evento == 'true'){
					$message = 'Se ha registrado la asistencia correctamente!!';
				}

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
