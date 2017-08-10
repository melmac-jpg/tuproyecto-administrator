<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class PrivacidadContenido extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.privacidad_contenido';

   	protected $primaryKey = 'codigo_privacidad_contenido';

    public static function getPrivacy($privacy)
    {
        switch ($privacy) :
            case 'private': return 1;
            case 'public': return 2;
            case 'hidden': return 3;
            default: return 'Not privacy identified';
        endswitch;
    }

	public static function getContentPrivacy()
	{
		$query = PrivacidadContenido::query();
		$query->select('codigo_privacidad_contenido as id', 'nombre_privacidad_contenido as text');
		return $query->get();
	}
}
