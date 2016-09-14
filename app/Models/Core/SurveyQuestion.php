<?php

namespace App\Models\core;

use Illuminate\Database\Eloquent\Model;

class SurveyQuestion extends Model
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
}
