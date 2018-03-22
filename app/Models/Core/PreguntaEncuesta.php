<?php

namespace App\Models\Core;

use Input;
use App\Models\Core\Estado;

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

    public static function getTypeField($type) {
        switch ($type) :
            case 'number': return 4;
            case 'select': return 15;
            case 'currency': return 19;
            case 'integer': return 24;
            default: return 'Not field type identified';
        endswitch;
    }

	public static function getQuestionsByForm()
	{
		$query = PreguntaEncuesta::query();
		$query->join('core.ver_preg_encuesta', 'pregunta_encuesta.codigo_pregunta_encuesta', '=', 'ver_preg_encuesta.codigo_pregunta_encuesta');
		$query->join('core.version_encuesta', 'ver_preg_encuesta.codigo_version_encuesta', '=', 'version_encuesta.codigo_version_encuesta');

		if(Input::has('formulario')){
			$query->where('pregunta_encuesta.codigo_encuesta', '=', Input::get('formulario'));
		}

		if(Input::has('version')){
			$query->where('version_encuesta.codigo_version_encuesta', '=', Input::get('version'));
		}

		$query->where('pregunta_encuesta.codigo_estado', Estado::getState('active'));

		// Get total posts
		$total_entries = $query->get()->count();

		// Order by
		$query->orderBy('numero_pregunta_encuesta', 'asc');
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $data;

		return $response;
	}

   	/**
	 * Defining Relations
	*/

    public function choices()
    {
        return $this->hasMany('App\Models\Core\OpcionPreguntaEncuesta', 'codigo_pregunta_encuesta', 'codigo_pregunta_encuesta');
    }
}
