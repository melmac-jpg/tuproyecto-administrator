<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input;

class OcupacionPersona extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.ocupacion_persona';

   	protected $primaryKey = 'codigo_ocupacion_persona';

   	public $timestamps = false;

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_ocupacion_persona'	=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getOccupation($occupation)
	{
		$query = OcupacionPersona::query();
		$query->select('codigo_ocupacion_persona', 'nombre_ocupacion_persona', 'codigo_estado');
		$query->where('codigo_ocupacion_persona', '=', $occupation);
		return $query->first();
	}

	public static function getOccupations()
	{
		$query = OcupacionPersona::query();
		$query->select('codigo_ocupacion_persona', 'nombre_ocupacion_persona', 'codigo_estado');

		if(Input::has('nombre_ocupacion_persona')) {
			$query->whereRaw("nombre_ocupacion_persona ilike '%".Input::get('nombre_ocupacion_persona')."%'");
		}

		if(Input::has('codigo_estado')){
			$query->where('codigo_estado', '=', Input::get('codigo_estado'));
		}

		$query->orderby('nombre_ocupacion_persona','asc');

		return $query->get();
	}
}
