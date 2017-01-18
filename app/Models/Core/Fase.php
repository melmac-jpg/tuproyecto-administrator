<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use App\Models\Core\Estado;

class Fase extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.fase';

   	protected $primaryKey = 'codigo_fase';

   	public static function getIdPhase($phase) {
    	switch ($phase) :
		    case 'general': return 1;
		    case 'one_challenge': return 134;
		    case 'two_challenge': return 137;
		    case 'three_challenge': return 138;
		    case 'four_challenge': return 139;
		    case 'challenge_1.2': return 150;
			default: return 'Not phase identified';
		endswitch;
    }

   	public static function getPhaseProgram($program)
    {
	    $query = Fase::query();
	    $query->select('fase.codigo_fase as key', 'nombre_fase as value');
	    $query->where('fase.codigo_estado', '=', Estado::getState('active'));
	    $query->where('fase.codigo_convocatoria', $program);
	    $query->orderby('orden_fase','asc');
		return $query->get();
	}
}
