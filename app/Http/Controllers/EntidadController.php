<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Log, TuProyecto;

use App\Models\Core\Entidad, App\Models\Core\Estado, App\Models\Core\TemaMentoria;

class EntidadController extends Controller
{
	/**
     * Instantiate a new EntidadController instance.
     */
    public function __construct()
    {
		$this->middleware('ability:admin|super-admin,view,entidad', ['except' => ['search', 'update']]);
        $this->middleware('ability:admin|super-admin,create,entidad', ['only' => ['create', 'store']]);
        $this->middleware('ability:admin|super-admin,edit,entidad', ['only' => ['edit', 'update']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {
			if($request->has('data') && !empty($request->data)){
				return Entidad::getEntities( $request->all() );
			}

			if($request->has('entity') && !empty($request->entity)){
				return Entidad::getEntityUrl($request->entity);
			}
            return Entidad::entities( $request->all() );
        }
		$states = Estado::getStates([], [Estado::getState('active'), Estado::getState('inactive')], $filter = null);
		return view('project.index', compact('states'));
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
    public function show($url)
    {
		$entity =  Entidad::getEntityUrl($url);

		if(!$entity instanceof Entidad) {
            abort(404);
		}
		$entityBuild = Entidad::buildEntity($entity);
		$mentorThemes = TemaMentoria::getThemesList();

        return view('project.detail', compact('entityBuild', 'mentorThemes'));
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
        if($request->ajax()){

			// Decrypt src-params
            list($codigo_entidad) = TuProyecto::decryptSrcParams($id);
            if(!$codigo_entidad || !is_numeric($codigo_entidad)) {
                abort(403);
            }

			$entity = Entidad::find($codigo_entidad);
			if(!$entity instanceof Entidad) {
				throw new \Exception("Entidad no encontrada {$codigo_entidad}");
			}

			// dd($entity);
			DB::beginTransaction();
            try {
				$entity->codigo_clase_empre_insti = $request->codigo_clase_empre_insti;
				$entity->save();

                // Commit Transaction
                DB::commit();
                return response()->json(['success' => true, 'message' => 'Se ha editado la clasificación correctamente!!']);

            }catch(\Exception $e){
                DB::rollback();
				Log::error(sprintf('%s:%s', 'EntidadController:update', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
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

    public function search(Request $request)
    {
        if($request->ajax()) {
            return Entidad::getEntities($request->all());
        }
        abort(403);
    }
}
