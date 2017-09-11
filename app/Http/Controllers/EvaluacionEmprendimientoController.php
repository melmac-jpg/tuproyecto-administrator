<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use DB, Lang, App, Log, Input;

use App\Models\Core\Estado, App\Models\Core\EvaluacionEmprendimiento;

class EvaluacionEmprendimientoController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,evaluacion', ['only' => ['index']]);
        $this->middleware('ability:admin|super-admin,create,evaluacion', ['only' => ['create', 'store']]);
        $this->middleware('ability:admin|super-admin,edit,evaluacion', ['only' => ['edit', 'update']]);
        $this->middleware('ability:admin|super-admin,remove,evaluacion', ['only' => ['destroy']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {
            return EvaluacionEmprendimiento::getDataEvaluations();
        }
        return view('evaluation.main');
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
    public function show(Request $request, $id)
    {
        $evaluation = EvaluacionEmprendimiento::find($id);
        if(!$evaluation instanceof EvaluacionEmprendimiento) {
            abort(404);
        }

        if ($request->ajax()) {
            $response = EvaluacionEmprendimiento::buildEvaluation($evaluation);
            return response()->json($response);
        }
        return view('evaluation.main');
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
	 * Display the data evaluation program.
	 *
	 * @return \Illuminate\Http\Response
	 */
	public function evaluations(Request $request)
	{
		if($request->ajax()){
			return EvaluacionEmprendimiento::getEvaluations();
		}
		abort(404);
	}
}
