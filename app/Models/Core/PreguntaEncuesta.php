<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class PreguntaEncuesta extends Model
{
    protected $table = 'core.pregunta_encuesta';

    protected $primaryKey = 'codigo_pregunta_encuesta';

    public static function getType($type) {
        switch ($type) :
            case 'open': return 1;
            case 'single': return 2;
            case 'multiple': return 3;
            case 'upload': return 4;
            case 'matriz': return 5;
            default: return 'Not type identified';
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
