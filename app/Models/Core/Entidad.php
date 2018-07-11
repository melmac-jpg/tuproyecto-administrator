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
		$query->select('usuario.codigo_usuario', 'usuario.nickname_usuario',
			DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS nombre_usuario"), 'founder.codigo_usuario as codigo_founder', 'founder.nickname_usuario as nickname_founder', 'founder.imagen_usuario as imagen_founder',
			DB::raw('initcap(etapa_proyecto.nombre_etapa_proyecto) as nombre_etapa_proyecto'),
			DB::raw('initcap(categoria_proyecto.nombre_categoria_proyecto) as nombre_categoria_proyecto'),
			DB::raw("trim(initcap(ciudadf.nombre_ciudad)) as ciudad_founder"),
			DB::raw("COALESCE(initcap(ciudadf.distrito_ciudad), '') as distrito_ciudad_founder"), 'paisf.nombre_pais as pais_founder',
			DB::raw("initcap(CASE WHEN founder.tipo_usuario = ".Usuario::typeUser('person')." THEN (trim(founder.nombre_usuario) || ' ' || trim(personaf.primer_apellido_persona) || ' ' || trim(personaf.segundo_apellido_persona)) ELSE founder.nombre_usuario END) as nombre_founder")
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

		$query->join('core.dato_entidad', 'usuario_institucion.codigo_usuario_institucion', '=', 'dato_entidad.codigo_usuario_institucion');
		$query->leftjoin('core.categoria_proyecto', 'dato_entidad.codigo_categoria_proyecto', '=', 'categoria_proyecto.codigo_categoria_proyecto');
		$query->leftjoin('core.etapa_proyecto', 'dato_entidad.codigo_etapa_proyecto', '=', 'etapa_proyecto.codigo_etapa_proyecto');

		if(isset($filters['nombre_usuario']) && !empty($filters['nombre_usuario'])){
			$query->whereRaw("(COALESCE(trim(usuario.nombre_usuario), '') || ' ' || COALESCE(trim(persona.primer_apellido_persona), '') || ' ' || COALESCE(trim(persona.segundo_apellido_persona), '')) ilike '%".trim($filters['nombre_usuario'])."%'");
		}

		if(isset($filters['codigo_etapa_proyecto']) && !empty($filters['codigo_etapa_proyecto'])){
			$query->where('dato_entidad.codigo_etapa_proyecto', '=', $filters['codigo_etapa_proyecto']);
		}

		if(isset($filters['codigo_categoria_proyecto']) && !empty($filters['codigo_categoria_proyecto'])){
			$query->where('categoria_proyecto.codigo_categoria_proyecto', '=', $filters['codigo_categoria_proyecto']);
		}

		if(isset($filters['correo_electronico_emprendedor']) && !empty($filters['correo_electronico_emprendedor'])){
			$query->where("founder.correo_electronico", '=', $filters['correo_electronico_emprendedor']);
		}

		$query->where('usuario.codigo_estado', '=', Estado::getState('active'));

		$query->distinct();
		$query->orderBy('nombre_usuario', 'asc');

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

	/**
	* Entity data detail from url.
	*/
	public static function getEntityUrl($nickname)
	{
        $query = Entidad::query();
		$query->select('entidad.*', 'usuario.descripcion_adicional_usuario', 'usuario.fecha_nacimiento_usuario', 'usuario.telefono_usuario',
			DB::raw("trim(initcap(ciudad.nombre_ciudad)) as nombre_ciudad"),
			DB::raw("COALESCE(initcap(ciudad.distrito_ciudad), '') as distrito_ciudad"), 'pais.nombre_pais', 'nombre_privacidad_contenido', 'icono_privacidad_contenido', 'usuario.nombre_usuario', 'usuario.imagen_usuario', 'usuario.biografia_usuario', 'usuario.facebook_usuario', 'usuario.twitter_usuario', 'usuario.linkedin_usuario', 'usuario.pagina_web_usuario', 'usuario.nickname_usuario', 'usuario.identificacion_usuario', 'dato_entidad.codigo_etapa_proyecto',  'dato_entidad.codigo_privacidad_contenido', 'descripcion_entidad','usuario.codigo_ciudad', 'nombre_clase_emprendimiento', 'clase_emprendimiento_insti.codigo_clase_emprendimiento', 'usuario.cargo_entidad', 'founder.codigo_usuario as codigo_founder', 'founder.nickname_usuario as nickname_founder', 'founder.imagen_usuario as imagen_founder',  DB::raw("trim(initcap(ciudadf.nombre_ciudad)) as ciudad_founder"), DB::raw("COALESCE(initcap(ciudadf.distrito_ciudad), '') as distrito_ciudad_founder"), 'paisf.nombre_pais as pais_founder', DB::raw("(CASE WHEN founder.tipo_usuario = ".Usuario::typeUser('person')." THEN (trim(founder.nombre_usuario) || ' ' || trim(personaf.primer_apellido_persona) || ' ' || trim(personaf.segundo_apellido_persona)) ELSE founder.nombre_usuario END) as nombre_founder"), 'dato_entidad.codigo_categoria_proyecto', 'categoria_proyecto.nombre_categoria_proyecto', 'dato_entidad.cor_codigo_categoria_proyecto', 'scategoria.nombre_categoria_proyecto as cor_nombre_categoria_proyecto', 'modelo_negocio_institucion');

		// User City / Country
		$query->join('seguridad.usuario', 'entidad.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->leftjoin('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
		$query->leftjoin('core.pais', 'ciudad.codigo_pais', '=', 'pais.codigo_pais');

		// Founder City / Country
		$query->join('seguridad.usuario as founder', 'entidad.seg_codigo_usuario', '=', 'founder.codigo_usuario');
		$query->leftjoin('core.ciudad as ciudadf', 'founder.codigo_ciudad', '=', 'ciudadf.codigo_ciudad');
		$query->leftjoin('core.pais as paisf', 'ciudadf.codigo_pais', '=', 'paisf.codigo_pais');
		$query->leftjoin('core.persona as personaf', 'personaf.codigo_usuario', '=', 'founder.codigo_usuario');

		$query->join('core.usuario_institucion', function($join){
       		$join->on('entidad.codigo_usuario', '=', 'usuario_institucion.codigo_usuario')
				->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
      	});
        $query->join('param.institucion', 'institucion.codigo_institucion', '=', 'usuario_institucion.codigo_institucion');

		$query->join('core.dato_entidad', 'usuario_institucion.codigo_usuario_institucion', '=', 'dato_entidad.codigo_usuario_institucion');
		$query->join('core.clase_emprendimiento_insti', function($join) {
            $join->on('entidad.codigo_clase_empre_insti', '=', 'clase_emprendimiento_insti.codigo_clase_empre_insti')
                ->where('clase_emprendimiento_insti.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('clase_emprendimiento_insti.codigo_estado', '=', Estado::getState('active'));
        });
		$query->join('core.clase_emprendimiento', 'clase_emprendimiento_insti.codigo_clase_emprendimiento', '=', 'clase_emprendimiento.codigo_clase_emprendimiento');

		$query->leftjoin('core.categoria_proyecto', 'dato_entidad.codigo_categoria_proyecto', '=', 'categoria_proyecto.codigo_categoria_proyecto');
		$query->leftjoin('core.categoria_proyecto as scategoria', 'dato_entidad.cor_codigo_categoria_proyecto', '=', 'scategoria.codigo_categoria_proyecto');
		$query->leftjoin('core.privacidad_contenido', 'dato_entidad.codigo_privacidad_contenido', '=', 'privacidad_contenido.codigo_privacidad_contenido');

		// $query->where(function ($query) {
		// 	$query->whereIn('dato_entidad.codigo_privacidad_contenido', [PrivacidadContenido::getPrivacy('public'), PrivacidadContenido::getPrivacy('hidden')]);
		// 	if(Auth::check()) {
		// 		$query->orWhere('entidad.seg_codigo_usuario', '=', Auth::user()->codigo_usuario);
		// 	}
		// });

		$query->whereRaw("trim(lower(usuario.nickname_usuario)) = trim(lower('$nickname'))");
		return $query->first();
	}

	/**
	* Build Entity.
	*/
   	public static function buildEntity($entity)
   	{
		$object = new \stdClass();
		$object->codigo_entidad = $entity->codigo_entidad;
		$object->codigo_usuario = $entity->codigo_usuario;
		$object->imagen_usuario = $entity->imagen_usuario;
		$object->descripcion_adicional_usuario = $entity->descripcion_adicional_usuario;
		$object->nombre_usuario = ucfirst(strtolower($entity->nombre_usuario));
		$object->biografia_usuario = $entity->biografia_usuario;
		$object->nickname_usuario = $entity->nickname_usuario;

		$object->codigo_etapa_proyecto = $entity->codigo_etapa_proyecto;
		$object->cor_codigo_categoria_proyecto = $entity->cor_codigo_categoria_proyecto;
		$object->codigo_categoria_proyecto = $entity->codigo_categoria_proyecto;
		$object->codigo_privacidad_contenido = $entity->codigo_privacidad_contenido;

		$object->codigo_clase_emprendimiento = $entity->codigo_clase_emprendimiento;
		$object->codigo_ciudad = $entity->codigo_ciudad;
		$object->nombre_ciudad = $entity->nombre_ciudad;
		$object->distrito_ciudad = $entity->distrito_ciudad;
		$object->nombre_pais = $entity->nombre_pais;
		$object->descripcion_entidad=  $entity->descripcion_entidad;
		$object->codigo_sector_interes = $entity->codigo_sector_interes;
		$object->codigo_tipo_sociedad = $entity->codigo_tipo_sociedad;
		$object->cubrimiento_entidad = $entity->cubrimiento_entidad;

		return $object;
   	}
}
