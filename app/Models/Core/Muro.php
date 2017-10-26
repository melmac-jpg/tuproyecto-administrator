<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Muro extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.muro';

	protected $primaryKey = 'codigo_muro';

	public $timestamps = false;

	public static function getVisibility($visibility)
    {
    	switch ($visibility) :
		    case 'private': return 0;
		    case 'public': return 1;
			default: return 'Not visibility identified';
		endswitch;
    }
}
