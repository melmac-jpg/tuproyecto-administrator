<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

class TerminosCondiciones extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'param.terminos_condiciones';

   	protected $primaryKey = 'codigo_terminos_condiciones';

   	public static function getTypeTerms($type) {
    	switch ($type) :
		    case 'terms': return 1;
		    case 'privacy': return 2;
		    case 'sales': return 3;
		    case 'mentoring': return 4;
			default: return 'Not event identified';
		endswitch;
    }
}
