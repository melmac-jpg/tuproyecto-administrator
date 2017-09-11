<?php

namespace App\Models\Seguridad;

use Zizaco\Entrust\EntrustPermission;

class Permiso extends EntrustPermission
{
    public static function getPermission($id)
	{
		$query = Permiso::query();
		$query->select('id', 'name', 'display_name', 'description');
		$query->where('id', $id);
		return $query->first();
	}
}
