<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Lang, App, Log;

use App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Core\AsignacionMarketplace, App\Models\Seguridad\Usuario;

class AsignacionMarketplaceController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		return view('marketplace.assignment.index');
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
		if($request->ajax()) {
			$data = $request->all();
			$assignmentMarketplace = new AsignacionMarketplace;

			$usuario = Usuario::find($data['codigo_usuario']);
			if(!$usuario instanceof Usuario){
				return 	response()->json(['success' => false, 'error' => 'El usuario no existe, verifique!!']);
			}

			if( $assignmentMarketplace->isValid($data) ){

				DB::beginTransaction();
				try {
					$assignmentMarketplace->codigo_estado 		= Estado::getState('active');
					$assignmentMarketplace->fecha_asignacion_mp = date('Y-m-d');

					$assignmentMarketplace->fill($data)->save();

					// Prepare response
					$response = AsignacionMarketplace::buildAssignment($assignmentMarketplace, Usuario::getPersonByUser($data['codigo_usuario']));
					$response->success = true;
					$response->message = 'El usuario ha sido creado satisfactoriamente.';

					// // Commit Transaction
					DB::commit();
					return response()->json($response);
				} catch (\Exception $e) {
					DB::rollback();
					Log::error($e->getMessage());
					return response()->json(['success' => false, 'errors' => trans('app.exception')]);
				}
			}
			return response()->json(['success' => false, 'error' => $assignmentMarketplace->errors]);
		}
		abort(404);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, $id)
    {
		$register = RegistroFaseUsuario::getRegisterPhase($id);
        if(!$register instanceof RegistroFaseUsuario) {
            abort(404);
        }
        return view('marketplace.assignment.detail', compact('register'));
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
