<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Datatables, Log, DB;

use App\Models\Core\SectorEconomico;

class SectorEconomicoController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,entidad/industria');
        $this->middleware('ability:admin|super-admin,create,entidad/industria', ['only' => ['create', 'store']]);
        $this->middleware('ability:admin|super-admin,edit,entidad/industria', ['only' => ['edit', 'update']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
		if($request->ajax()){
			return Datatables::of( SectorEconomico::getIndustries() )->make(true);
		}

        return view('project.industry.index');
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        return view('project.industry.create-edit');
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
			$industry = new SectorEconomico();
			if($industry->isValid($data)){
				DB::beginTransaction();
				try {
					$industry->nombre_sector_economico = $request->nombre_sector_economico;
					$industry->save();

					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'La industria ha sido creada correctamente!!', 'codigo_sector_economico' => $industry->codigo_sector_economico, 'redirect' => true]);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'SectorEconomicoController:store', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => trans('app.exception')]);
				}
			}
			return response()->json(['success' => false, 'errors' => $industry->errors]);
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
		if(!is_numeric($id)){
			abort(404);
		}

		$industry = SectorEconomico::getIndustry($id);
		if(!$industry instanceof SectorEconomico){
			abort(404);
		}

		return view('project.industry.create-edit', compact('industry'));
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
			$data = $request->all();
			$industry = SectorEconomico::getIndustry($id);
			if(!$industry instanceof SectorEconomico){
				throw new \Exception("Industria no encontrada {$id}");
			}

			if($industry->isValid($data)){
				DB::beginTransaction();
				try {

					$industry->nombre_sector_economico = $request->nombre_sector_economico;
					$industry->save();

					// Commit Transaction
					DB::commit();
					return response()->json(['success' => true, 'message' => 'La industria ha sido editada correctamente!!', 'codigo_sector_economico' => $industry->codigo_sector_economico]);

				}catch(\Exception $e){
					DB::rollback();
					Log::error(sprintf('%s:%s', 'SectorEconomicoController:update', $e->getMessage()));
					return response()->json(['success' => false, 'errors' => trans('app.exception')]);
				}
			}
			return response()->json(['success' => false, 'errors' => $industry->errors]);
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
