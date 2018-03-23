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
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->join('core.producto', function($join){
			$join->on('usuario.codigo_usuario', '=', 'producto.seg_codigo_usuario')
				->where('producto.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->leftJoin('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		if(Input::has('q')){
			$query->whereRaw("usuario.nombre_usuario ilike '%".trim(Input::get('q'))."%'");
		}

		$query->distinct();
		$query->orderby('text', 'asc');
		return $query->take(50)->get();
	}
}
