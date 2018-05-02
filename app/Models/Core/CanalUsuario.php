<?php

namespace App\Models\Core;

use DB, Input;

use App\Models\Seguridad\Usuario, App\Models\Core\Estado;

use Illuminate\Database\Eloquent\Model;

class CanalUsuario extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.canal_usuario';

   	protected $primaryKey = 'codigo_canal_usuario';

   	public $timestamps = false;

	public static function getUsersChannel()
	{
		$query = Usuario::query();
		$query->select('usuario.codigo_usuario', 'usuario.imagen_usuario', 'usuario.correo_electronico', 'usuario.nickname_usuario', DB::raw('initcap(nombre_ciudad) as nombre_ciudad'), DB::raw("(usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) as user_name"), 'canal_usuario.codigo_canal_usuario');
		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario.codigo_usuario', '=', 'usuario_institucion.codigo_usuario')
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
		});

		$query->join('core.canal_usuario', function($join) {
			$join->on('usuario_institucion.codigo_usuario_institucion', '=', 'canal_usuario.codigo_usuario_institucion')
				->where('canal_usuario.codigo_canal', '=', Input::get('channel'));
		});

		$query->join('core.persona','usuario.codigo_usuario','=','persona.codigo_usuario');
		$query->leftjoin('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');

		if(Input::has('correo_electronico')){
			$query->whereRaw("correo_electronico ilike '%".Input::get('correo_electronico')."%'");
		}

		if(Input::has('nombre_usuario')){
			$query->whereRaw("nombre_usuario ilike '%".Input::get('nombre_usuario')."%'");
		}

		// Get total posts
		$total_entries = $query->count();

		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		$response = new \stdClass();
		$response->total_entries = $data->count() > 0 ? $total_entries: 0;
		$response->items = $data;
   		return $response;
	}

	public static function getUserchannel($user, $institution)
	{
		$query = CanalUsuario::query();
		$query->join('core.usuario_institucion', 'canal_usuario.codigo_usuario_institucion', '=', 'usuario_institucion.codigo_usuario_institucion');
		$query->where('usuario_institucion.codigo_usuario_institucion', '=', $institution);
		$query->where('usuario_institucion.codigo_usuario', '=', $user);
		$query->where('canal_usuario.codigo_canal', '=', Input::get('channel'));
		return $query->first();
	}
}
