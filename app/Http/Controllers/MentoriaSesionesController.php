<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;

use DB, Log, Response, Auth;
use App\Models\Aprende\Mentoria,
    App\Models\Aprende\TareaMentoria,
    App\Models\Aprende\TagSesionMentoria,
    App\Models\Core\Estado,
    App\Models\Core\SesionMasiva;

class MentoriaSesionesController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth');
        // $this->middleware('subscription', ['only' => ['store', 'create']]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        //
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
        $data = $request->all();

        $sesion_masiva = SesionMasiva::query();
        $sesion_masiva->join('aprende.mentoria', 'sesiones_masivas.codigo_sesion_masiva', '=', 'mentoria.codigo_sesion_masiva');
        $sesion_masiva->where('sesiones_masivas.codigo_mentoria_masiva', $data['codigo_mentoria_masiva']);
        $sesion_masiva->where('sesiones_masivas.codigo_sesion_masiva', $data['codigo_sesion_masiva']);
        $sesion_masiva = $sesion_masiva->get();

            try {
                    DB::beginTransaction();
                    foreach ($sesion_masiva as $key => $sesion) {
                        $mentoria = Mentoria::find($sesion->codigo_mentoria);
                        if (!$mentoria instanceof Mentoria) {
                            $errormsg = "No se encuentra la Mentoria" . $sesion->codigo_mentoria;
                            Log::error(sprintf('%s:%s', 'MentoriaSessionesController@generalObjetive', $errormsg));
                            return Response::json(array('success' => false, 'errors' => $errormsg));
                        }

                        $duration = implode(",", [$data['mentoring-duration-hour-value'], $data['mentoring-duration-minutes-value']]);

                        $mentoria->descripcion_mentoria = $data['mentoring_description'];
                        $mentoria->objetivo_mentor = $data['mentoring-objetive-general'];
                        $mentoria->duration_mentoring = $duration;
                        $mentoria->fase = $data['mentoring-phase'];
                        $mentoria->diagnostico = $data['mentoring-diagnosis'];
                        $mentoria->recomendacion = $data['mentoring-recommends'];
                        $mentoria->seguimiento = $data['mentoring-tracing'];
                        // $mentoria->asignacion_voucher = $data['mentoring-tracing'];
                        $mentoria->save();

                        //add TareaMentoria
                        if (!empty($data['mentoring-task-session'])) {
                            $taskMentoring = new TareaMentoria;
                            $taskMentoring->codigo_mentoria = $mentoria->codigo_mentoria;
                            $taskMentoring->descripcion_tarea_mentoria = $data['mentoring-task-session'];
                            $taskMentoring->codigo_estado = Estado::getState('active');
                            $taskMentoring->save();
                        }

                        //Tags Mentoring
                        if (!empty($data['mentoring-tags-title']) && !empty($data['mentoring-tags-value'])) {
                            $tagsMentoring = new TagSesionMentoria;
                            $tagsMentoring->codigo_mentoria = $mentoria->codigo_mentoria;
                            $tagsMentoring->nombre_tag_sesion_mentoria = $data['mentoring-tags-title'];
                            $tagsMentoring->valor_tag_sesion_mentoria = $data['mentoring-tags-value'];
                            $tagsMentoring->codigo_estado = Estado::getState('active');
                            $tagsMentoring->save();
                        }

                    }

                    DB::commit();
                    return Response::json([
                                            'success' => true,
                                            'message' => 'Datos cargados correctamente.'
                                        ]);
            } catch (\Exception $e) {
                DB::rollback();
                Log::error(sprintf('%s:%s', 'MentoriaSesionesController@descriptionMentoring', $e->getMessage()));
                return Response::json(array('success' => false, 'errors' =>  $e->getMessage()));
            }
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, $id)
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
	 * @param Illuminate\Http\Request $request
     * @return \Illuminate\Http\Response
     */
    public function destroy(Request $request, $id)
    {
        //
	}
}
