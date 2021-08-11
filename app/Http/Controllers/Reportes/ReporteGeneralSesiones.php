<?php

namespace App\Http\Controllers\Reportes;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Seguridad\Usuario;


class ReporteGeneralSesiones extends Controller
{
  /**
   * Display a listing of the resource.
   *
   * @return \Illuminate\Http\Response
   */
  public function index()
  {
    return view('reports.sessions.sessions');
  }



  /**
   * Store a newly created resource in storage.
   *
   * @param  \Illuminate\Http\Request  $request
   * @return \Illuminate\Http\Response
   */
  public function store(Request $request)
  {
    \Artisan::queue('admin:sesiones', [
      'user' => \Auth::user()->codigo_usuario,
      'institution' => session('institution')->codigo_institucion,
    ]);

    $user = Usuario::find(\Auth::user()->codigo_usuario);
    if(!$user instanceof Usuario) {
      throw new \Exception("Error recuperando reporte general de mentorias ".\Auth::user()->codigo_usuario);
    }

    activity()
      ->performedOn($user)
      ->withProperties([
        'attributes' => [
          'user' => $user->nombre_usuario,
          'user_id' => $user->codigo_usuario,
          'report' => 'general de sesiones'
        ]
      ])
      ->log('activitylog.reports');

    return redirect()->route('reportes.mentorias.index')->with('message', trans('app.reports.success', ['email' => \Auth::user()->correo_electronico]));
  }


}
