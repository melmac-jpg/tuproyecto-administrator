<?php

namespace App\Models\Seguridad;

use Input;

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
