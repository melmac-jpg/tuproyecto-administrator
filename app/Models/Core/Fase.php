<?php

namespace App\Models\Core;

use Validator,Input;

use App\Models\BaseModel, App\Models\Core\Estado;

class Fase extends BaseModel
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.fase';

   	protected $primaryKey = 'codigo_fase';

   	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['codigo_convocatoria', 'nombre_fase', 'descripcion_fase', 'fecha_inicio_fase', 'fecha_fin_fase', 'resumen_fase', 'codigo_evaluacion_emprendimiento', 'codigo_privacidad_contenido', 'rango_superior_evaluacion', 'rango_inferior_evaluacion', 'numero_maximo_evaluadores'];

	protected $nullable = ['codigo_evaluacion_emprendimiento'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'codigo_convocatoria' => 'required',
			'nombre_fase' => 'required',
			'descripcion_fase' => 'required',
			'fecha_inicio_fase' => 'required',
			'fecha_fin_fase' => 'required',
			'resumen_fase' => 'required',
			'codigo_privacidad_contenido' => 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

   	public static function getIdPhase($phase) {
    	switch ($phase) :
		    case 'general': return 1;
			case 'one_challenge': return 134;
			case 'one_challenge_empodera': return 204;
			case 'two_challenge': return 137;
			case 'two_challenge_empodera': return 213;
			case 'three_challenge': return 138;
			case 'three_challenge_empodera': return 214;			
		    case 'four_challenge': return 139;
			case 'challenge_1.2': return 150;
			case 'challenge_empodera_1.2': return 212;
		    case 'register': return 202;
			case 'reg_emprende_bog_2019' : return 210;
			case 'diag_emprende_bog_2019' : return 219;
			default: return 'Not phase identified';
		endswitch;
    }

   	public static function getPhaseProgram($program)
    {
	    $query = Fase::query();
	    $query->where('codigo_convocatoria', $program);
	    $query->orderby('orden_fase','asc');
		return $query->get();
	}

	public static function getResourceOfPhase($convocatoria, $fase) {
	    $query = Fase::query();
	    $query->join('core.adjunto_fase', 'adjunto_fase.codigo_fase', '=', 'fase.codigo_fase');
	    $query->join('core.adjunto', 'adjunto.codigo_adjunto', '=', 'adjunto_fase.codigo_adjunto');
	    $query->join('core.tipo_recurso_fase', 'tipo_recurso_fase.codigo_tipo_recurso_fase', '=', 'adjunto_fase.codigo_tipo_recurso_fase');
	    $query->where('fase.codigo_convocatoria', '=', $convocatoria);
	    $query->where('fase.codigo_fase', '=', $fase);
	    $data = $query->get();
      $totalRecord = $data->count();

      if ($totalRecord > 0) {
        $obj =  new \stdClass();
        $obj->codigo_adjunto = $data[0]->codigo_adjunto;
        $obj->codigo_tipo_adjunto = $data[0]->codigo_tipo_adjunto;
        $obj->direccion_adjunto = $data[0]->direccion_adjunto;
        $obj->nombre_adjunto = $data[0]->nombre_adjunto;
        $obj->codigo_recurso_fase = $data[0]->codigo_tipo_recurso_fase;
        $obj->nombre_recurso_fase = $data[0]->nombre_tipo_recurso_fase;
        $obj->descripcion_adjunto_fase = $data[0]->descripcion_adjunto_fase;
        return $obj;
      } else {
        return null;
      }
  }

	public static function getMaxPhase()
	{
		$query = Fase::query();
		$query->where('codigo_convocatoria', '=', Input::get('codigo_convocatoria'));
		return $query->max('orden_fase');
	}
}
