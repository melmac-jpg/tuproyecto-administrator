<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Especialidad extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.especialidad';

	protected $primaryKey = 'codigo_especialidad';

	public $timestamps = false;

    public static function getType($type) {
    	switch ($type) :
		    case 'user': return 1;
		    case 'theme': return 2;
			default: return 'Not type identified';
		endswitch;
    }

	public static function getSpecialty($specialty){
		switch ($specialty) {
			case 'other': return 16;
			default: return 'Not type user identified';
		}
	}

    public static function getSpecialties($type)
    {
        $query = self::query();
        $query->select('codigo_especialidad', 'nombre_especialidad');
     	$query->where('tipo_especialidad', $type);
        $query->orderby('nombre_especialidad','asc');
        return $query->get();
    }
}
