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


   	public static function getPhaseProgram($program)
    {
	    $query = Fase::query();
	    $query->select('fase.codigo_fase as key', 'nombre_fase as value');
	    $query->where('fase.codigo_estado', '=', Estado::getState('active'));
	    $query->where('fase.codigo_convocatoria', $program);
	    $query->orderby('codigo_fase','asc');
		return $query->get();
	}
}
