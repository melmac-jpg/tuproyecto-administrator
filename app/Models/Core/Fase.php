<?php

namespace App\Models\Core;

use Validator,Input;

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

   	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['codigo_convocatoria', 'nombre_fase', 'descripcion_fase', 'fecha_inicio_fase', 'fecha_fin_fase', 'resumen_fase', 'codigo_evaluacion_emprendimiento', 'codigo_privacidad_contenido', 'rango_superior_evaluacion', 'rango_inferior_evaluacion', 'numero_maximo_evaluadores'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'codigo_convocatoria'				=> 'required',
			'nombre_fase'						=> 'required',
			'descripcion_fase'					=> 'required',
			'fecha_inicio_fase'					=> 'required',
			'fecha_fin_fase'					=> 'required',
			'resumen_fase'						=> 'required',
			'codigo_evaluacion_emprendimiento'	=> 'required',
			'codigo_privacidad_contenido'		=> 'required',
			'rango_superior_evaluacion'			=> 'required',
			'rango_inferior_evaluacion'			=> 'required',
			'numero_maximo_evaluadores'			=> 'required'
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
	    // $query->where('codigo_estado', '=', Estado::getState('active'));
	    $query->where('codigo_convocatoria', $program);
	    $query->orderby('orden_fase','asc');
		return $query->get();
	}

	public static function getMaxPhase()
	{
		$query = Fase::query();
		$query->where('codigo_convocatoria', '=', Input::get('codigo_convocatoria'));
		return $query->max('orden_fase');
	}
}
