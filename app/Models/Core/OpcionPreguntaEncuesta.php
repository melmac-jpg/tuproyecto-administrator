<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class OpcionPreguntaEncuesta extends Model
{
	protected $table = 'core.opcion_encuesta';

    protected $primaryKey = 'codigo_opcion_encuesta';

    public static function getAxis($axis)
    {
    	switch ($axis) :
		    case 'y': return 1;
		    case 'x': return 2;
			default: return 'Not axis identified';
		endswitch;
    }
}
