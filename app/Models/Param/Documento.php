<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

class Documento extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'param.documento';

	protected $primaryKey = 'codigo_documento';

	public static function getClass($class) {
    	switch ($class) :
		    case 'person': return 1;
		    case 'entity': return 2;
			default: return 'Not class identified';
		endswitch;
    }
}
