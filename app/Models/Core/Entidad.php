<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Datatables, DB, Input;

use App\Models\Seguridad\Usuario, App\Models\Seguridad\Rol;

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

	public static function getEntities(array $filters = [])
	{
		$query = Usuario::query();
		$query->select('usuario.codigo_usuario as id', DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS text") );

		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
				->whereNotIn('usuario_institucion.codigo_estado', [Estado::getState('inactive'), Estado::getState('removed')])
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		switch (isset($filters['data']) ? $filters['data'] : '') {
			case Rol::getRol('seller'):
				$query->join('core.producto', function($join){
					$join->on('usuario.codigo_usuario', '=', 'producto.seg_codigo_usuario')
					->where('producto.codigo_institucion', '=', session('institution')->codigo_institucion);
				});
				$query->leftJoin('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');

				if(isset($filters['q']) && !empty($filters['q'])){
					$query->whereRaw("(COALESCE(trim(usuario.nombre_usuario), '') || ' ' || COALESCE(trim(persona.primer_apellido_persona), '') || ' ' || COALESCE(trim(persona.segundo_apellido_persona), '')) ilike '%".trim($filters['q'])."%'");
				}

				$query->distinct();
				$query->orderBy('text', 'asc');
				return $query->take(50)->get();
			break;

			default:
				$query->join('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');
			break;
		}

		if(isset($filters['text']) && !empty($filters['text'])){
			$query->whereRaw("(COALESCE(trim(usuario.nombre_usuario), '') || ' ' || COALESCE(trim(persona.primer_apellido_persona), '') || ' ' || COALESCE(trim(persona.segundo_apellido_persona), '')) ilike '%".trim($filters['text'])."%'");
		}

		$query->where('usuario.codigo_estado', '=', Estado::getState('active'));

		$query->distinct();
		$query->orderby('text', 'asc');

		return Datatables::of( $query )->make(true);
	}
}
