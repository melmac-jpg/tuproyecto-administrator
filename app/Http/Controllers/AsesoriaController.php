<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use App\Models\Core\Asesoria, App\Models\Core\TemaMentoria, App\Models\Core\Estado;

class AsesoriaController extends Controller
{
	/**
     * Instantiate a new Controller instance.
     */
    public function __construct()
    {
        $this->middleware('ability:admin|super-admin,view,mentoria');
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()){
			if($request->has('entidad') && !empty($request->entidad)){
				return Asesoria::getMentoring( $request->all() );
			}
			return Asesoria::getMentoring( $request->all() );
		}

		$mentorThemes = TemaMentoria::getThemesList();
        $states = Estado::getStates([], [Estado::getState('active'), Estado::getState('rejected'), Estado::getState('pending')], $filter = null);

		return view('mentor.index', compact('mentorThemes', 'states'));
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
		if(!is_numeric($id)){
			abort(404);
		}

		$mentor = Asesoria::getMentor($id);
		if(!$mentor instanceof Asesoria){
			abort(404);
		}

		$attached = $mentor->attachedAdvice()->get();

        return view('mentor.detail', compact('mentor', 'attached'));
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
