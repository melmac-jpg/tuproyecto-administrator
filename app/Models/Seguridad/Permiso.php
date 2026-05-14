<?php

namespace App\Models\Seguridad;

use Illuminate\Database\Eloquent\Model;

class Permiso extends Model
{
    protected $table = 'seguridad.permiso';

	public static function getPermission($permission) {
    	switch ($permission) :
		    case 'login-admin': return 11;
			default: return 'Not permission identified';
		endswitch;
    }
}
