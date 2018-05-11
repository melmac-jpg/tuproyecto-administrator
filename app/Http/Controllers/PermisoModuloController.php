<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

use DB, Log;

use App\Models\Seguridad\PermisoModulo, App\Models\Seguridad\Rol, App\Models\Seguridad\Permiso, App\Models\Seguridad\PermisoRol;

use App\Models\Bita\LogActivity;

class PermisoModuloController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()){
			return PermisoModulo::getPermissionsByRole($request->role, $request->type);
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
        if($request->ajax()){
			$data = $request->all();
			$role = Rol::getRole($request->data['data_id']);
			if(!$role instanceof Rol){
				throw new \Exception("Rol no encontrado");
			}

			DB::beginTransaction();
			try {
				foreach ($data as $value) {
					if(isset($value['option_id'])) {
						foreach($value['option_id'] as $permission){
							list($permission_id, $module_id) = explode("_", $permission);
							$role->attachPermission($permission_id, ['codigo_modulo' => $module_id]);
						
                            // $activity = LogActivity::all()->last();
                            // dd($activity);
                            // activity()->log('Look mum, I logged something');
                        }
					}
		        }

				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => 'Se ha asignado el permiso  correctamente!!']);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'PermisoModuloController:store', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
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
    public function destroy(Request $request, $id)
    {
		if($request->ajax()){
			$data = $request->all();
			$role = Rol::getRole($request->data['data_id']);
			if(!$role instanceof Rol){
				throw new \Exception("Rol no encontrado");
			}

			DB::beginTransaction();
			try {
				foreach ($data as $value) {
					if(isset($value['option_id'])) {
						foreach($value['option_id'] as $permission){
							list($permission_id, $module_id) = explode("_", $permission);

							$permission_role = PermisoRol::where('codigo_modulo', $module_id)->where('role_id', $role->id)->where('permission_id', $permission_id)->first();
							if($permission_role instanceof PermisoRol) {
								$permission_role->delete();
							}
						}
					}
		        }

				// Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => 'Se ha removido el permiso  correctamente!!']);

			}catch(\Exception $e){
				DB::rollback();
				Log::error(sprintf('%s:%s', 'PermisoModuloController:destroy', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
			}
		}
		abort(404);
    }
}
