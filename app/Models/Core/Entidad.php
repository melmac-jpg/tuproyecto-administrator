<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Input;

use App\Models\Seguridad\Usuario;

class Entidad extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.entidad';

   	protected $primaryKey = 'codigo_entidad';

   	public $timestamps = false;

	public static function getEntity($entity)
	{
		$query = Entidad::query();
		$query->join('seguridad.usuario', 'entidad.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->where('entidad.codigo_usuario', '=', $entity);
		return $query->first();
	}

	public static function getEntities()
	{
		$query = Usuario::query();
		$query->select('usuario.codigo_usuario as id', DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS text") );

		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
		});

		$query->leftJoin('seguridad.rol_usuario', function($join) {
			$join->on('rol_usuario.user_id', '=', 'usuario.codigo_usuario')
				->where('rol_usuario.role_id', '=', Input::get('data') )
				->where('rol_usuario.codigo_institucion', '=', session('institution')->codigo_institucion);
        });

		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');
		$query->leftJoin('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
		$query->leftJoin('seguridad.usuario as seller', 'entidad.seg_codigo_usuario', '=', 'seller.codigo_usuario');
		$query->leftJoin('seguridad.rol_usuario as rol_seller', function($join) {
			$join->on('rol_seller.user_id', '=', 'seller.codigo_usuario')
				->where('rol_seller.role_id', '=', Input::get('data') )
				->where('rol_seller.codigo_institucion', '=', session('institution')->codigo_institucion);
        });

		if(Input::has('q')){
			$query->whereRaw("usuario.nombre_usuario ilike '%".trim(Input::get('q'))."%'");
		}

		$query->whereRaw("(CASE WHEN usuario.tipo_usuario = 1 THEN rol_usuario.role_id IS NOT NULL ELSE rol_seller.role_id IS NOT NULL END)");

		$query->where('usuario.codigo_estado', Estado::getState('active'));
		$query->orderby('usuario.nombre_usuario', 'asc');
		return $query->take(50)->get();
	}
}
