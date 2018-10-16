<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Notificacion extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.notificacion';

	protected $primaryKey = 'codigo_notificacion';

	public $timestamps = false;

	/**
	 * Type
	 *
	 * @var array
	 */
	public static $type = [1 => 'Módulo', 2  => 'Texto'];

	public static function getTypeNotification($type)
	{
		switch ($type) {
			case 'module': return 1;
		    case 'text': return 2;
			default: return 'Not type notification identified';
		}
	}
}
