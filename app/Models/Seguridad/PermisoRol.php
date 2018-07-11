<?php

namespace App\Models\Seguridad;

use Illuminate\Database\Eloquent\Model;

class PermisoRol extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'seguridad.permiso_rol';

	protected $primaryKey = 'codigo_permiso_rol';

	public $timestamps = false;

	// public function getDescriptionForEvent(string $eventName): string
 //    {
 //        return "This model has been {$eventName}";
 //    }

 //    protected static $logAttributes = ['title', 'display_name', 'nombre_modulo'];
    
	// public function getDescriptionForEvent(string $eventName): string
 //    {
	// 	if($eventName == 'created'){
	// 		return "Se ha asignado el permiso :properties.attributes.display_name";
	// 	}

	// 	if($eventName == 'deleted'){
	// 		return "Se ha removido el permiso :properties.attributes.display_name del módulo :properties.attributes.nombre_modulo asignado al rol :properties.attributes.title";
	// 	}
 //    }

	// public static function logChanges(Model $model): array
	// {
	//     return [
	// 		'title' => $model->rol->title,
	// 		'display_name' => $model->permiso->display_name,
	// 		'nombre_modulo' => $model->modulo->nombre_modulo

	// 	];
	// }

	public function rol()
	{
		return $this->hasOne('App\Models\Seguridad\Rol', 'id', 'role_id');
	}

	public function permiso()
	{
		return $this->hasOne('App\Models\Seguridad\Permiso', 'id', 'permission_id');
	}

	public function modulo()
	{
		return $this->hasOne('App\Models\seguridad\Modulo', 'codigo_modulo', 'codigo_modulo');
	}
}
