<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class PreguntaEncuesta extends Model
{
    protected $table = 'core.pregunta_encuesta';

    protected $primaryKey = 'codigo_pregunta_encuesta';

    public static function getTypeQuestion($type_question) {
    	switch ($type_question) :
		    case 'open': return 1;
		    case 'simple_closed': return 2;
		    case 'multiple_closed': return 3;
		    case 'upload': return 4;
		    case 'matrix': return 5;
			default: return 'Not type question identified';
		endswitch;
    }

   	/**
	 * Defining Relations
	*/

    public function choices()
    {
        return $this->hasMany('App\Models\Core\OpcionPreguntaEncuesta', 'codigo_pregunta_encuesta', 'codigo_pregunta_encuesta');
    }
}
