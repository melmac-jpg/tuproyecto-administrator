<?php

namespace App\Models\Seguridad;

use Input, Cache;

use Zizaco\Entrust\EntrustRole;

class Rol extends EntrustRole
{
	public static function getRoles()
	{
		$query = Rol::query();
		$query->select('title', 'description', 'rol_institucion.codigo_estado');
		$query->join('seguridad.rol_institucion', function($join){
			$join->on('rol.id', '=', 'rol_institucion.role_id')
				->where('rol_institucion.codigo_rol_institucion', '=', session('institution')->codigo_institucion);
		});

		if(Input::has('title')){
			$query->whereRaw("title ilike '%".trim(Input::get('title'))."%'");
		}

		if(Input::has('codigo_estado')){
			return 'entra';
			$query->where("codigo_estado", Input::get('codigo_estado'));
		}

		return $query->get();
	}

    //Big block of caching functionality.
    public function cachedPermissions($module = null)
    {
        $rolePrimaryKey = $this->primaryKey;
        $modulePrimaryKey = $module ?: 'general';
        $cacheKey = "entrust_permissions_for_role_{$this->$rolePrimaryKey}_$modulePrimaryKey";

        return Cache::tags(config('entrust.permission_role_table'))->remember($cacheKey, config('cache.ttl'), function () use($module) {
        	$query = $this->perms()->join('seguridad.modulo', 'modulo.codigo_modulo', '=', 'permiso_rol.codigo_modulo');
        	if( !is_null($module) ) {
            	return $query->where('modulo.url_modulo', $module);
        	}
        	return $query->get();
        });
    }

    /**
     * Many-to-Many relations with the permission model.
     * Named "perms" for backwards compatibility. Also because "perms" is short and sweet.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function perms()
    {
        return $this->belongsToMany(config('entrust.permission'), config('entrust.permission_role_table'), 'role_id', 'permission_id');
    }
}
