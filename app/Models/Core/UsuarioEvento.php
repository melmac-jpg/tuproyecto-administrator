<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB;

class UsuarioEvento extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.usuario_evento';

   	protected $primaryKey = 'codigo_usuario_evento';

	public $timestamps = false;

	public static function usuariosEvento(array $filters = [])
	{
		$query = UsuarioEvento::query();
		$query->select('identificacion_usuario', 'movil_usuario', 'correo_electronico', 'fecha_usuario_evento', 'asistencia_evento', 'usuario.codigo_usuario', 'codigo_usuario_evento',
			DB::raw("initcap(usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) as nombre_usuario")
		);
		$query->join('core.usuario_institucion', function($join){
			$join->on('usuario_evento.codigo_usuario_institucion', '=', 'usuario_institucion.codigo_usuario_institucion')
				->where('codigo_institucion', session('institution')->codigo_institucion);
		});

		$query->join('seguridad.usuario', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		if(isset($filters['correo_electronico']) && !empty($filters['correo_electronico'])){
			$query->whereRaw("usuario.correo_electronico ilike '%".trim($filters['correo_electronico'])."%'");
		}

		if(isset($filters['identificacion_usuario']) && !empty($filters['identificacion_usuario'])){
			$query->where('identificacion_usuario', $filters['identificacion_usuario']);
		}

		$query->where('codigo_evento', $filters['codigo_evento']);
		$query->orderBy('fecha_usuario_evento', 'desc');
		return $query->get();
	}
}
