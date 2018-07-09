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

	public static function entities(array $filters = [])
	{
		$query = Usuario::query();
		$query->select('usuario.codigo_usuario',
			DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS nombre_usuario"), 'founder.codigo_usuario as codigo_founder', 'founder.nickname_usuario as nickname_founder', 'founder.imagen_usuario as imagen_founder',
			DB::raw("trim(initcap(ciudadf.nombre_ciudad)) as ciudad_founder"),
			DB::raw("COALESCE(initcap(ciudadf.distrito_ciudad), '') as distrito_ciudad_founder"), 'paisf.nombre_pais as pais_founder', DB::raw("(CASE WHEN founder.tipo_usuario = ".Usuario::typeUser('person')." THEN (trim(founder.nombre_usuario) || ' ' || trim(personaf.primer_apellido_persona) || ' ' || trim(personaf.segundo_apellido_persona)) ELSE founder.nombre_usuario END) as nombre_founder")
		);

		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
				->whereNotIn('usuario_institucion.codigo_estado', [Estado::getState('inactive'), Estado::getState('removed')])
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		$query->join('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');

		// Founder City / Country
		$query->join('seguridad.usuario as founder', 'entidad.seg_codigo_usuario', '=', 'founder.codigo_usuario');
		$query->leftjoin('core.ciudad as ciudadf', 'founder.codigo_ciudad', '=', 'ciudadf.codigo_ciudad');
		$query->leftjoin('core.pais as paisf', 'ciudadf.codigo_pais', '=', 'paisf.codigo_pais');
		$query->leftjoin('core.persona as personaf', 'personaf.codigo_usuario', '=', 'founder.codigo_usuario');


		if(isset($filters['nombre_usuario']) && !empty($filters['nombre_usuario'])){
			$query->whereRaw("(COALESCE(trim(usuario.nombre_usuario), '') || ' ' || COALESCE(trim(persona.primer_apellido_persona), '') || ' ' || COALESCE(trim(persona.segundo_apellido_persona), '')) ilike '%".trim($filters['nombre_usuario'])."%'");
		}

		$query->where('usuario.codigo_estado', '=', Estado::getState('active'));

		$query->distinct();
		$query->orderby('nombre_usuario', 'asc');

		return Datatables::of( $query )->make(true);
	}

	public static function getEntities(array $filters = [])
	{
		$query = Usuario::query();
		$query->select('usuario.codigo_usuario as id',
			DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS text")
		);

		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
				->whereNotIn('usuario_institucion.codigo_estado', [Estado::getState('inactive'), Estado::getState('removed')])
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		switch (isset($filters['data']) ?? $filters['data']) {
			case Rol::getRol('seller'):
				$query->join('core.producto', function($join){
					$join->on('usuario.codigo_usuario', '=', 'producto.seg_codigo_usuario')
					->where('producto.codigo_institucion', '=', session('institution')->codigo_institucion);
				});
				$query->leftJoin('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');

				if(isset($filters['q']) && !empty($filters['q'])){
					$query->whereRaw("(COALESCE(trim(usuario.nombre_usuario), '') || ' ' || COALESCE(trim(persona.primer_apellido_persona), '') || ' ' || COALESCE(trim(persona.segundo_apellido_persona), '')) ilike '%".trim($filters['q'])."%'");
				}

			break;
		}

		$query->distinct();
		$query->orderBy('text', 'asc');
		return $query->take(50)->get();
	}
}
