<?php

namespace App\Models\Core;

use Input, Cache, Validator, DB;

use App\Models\Core\Estado;

use Illuminate\Database\Eloquent\Model;

class Formulario extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.encuesta';

	protected $primaryKey = 'codigo_encuesta';

	public $timestamps = false;


	public static function getFormsAlls()
	{
		$query = Formulario::query();
		$query->select('nombre_encuesta', 'descripcion_encuesta', 'encuesta_institucion.codigo_estado');
		$query->join('core.encuesta_institucion', function ($join){
			$join->on('encuesta.codigo_encuesta', '=', 'encuesta_institucion.codigo_encuesta')
				->where('encuesta_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		if(Input::has('nombre_encuesta')){
			$query->whereRaw("nombre_encuesta ilike '%".trim(Input::get('nombre_encuesta'))."%'");
		}

		if(Input::has('codigo_estado')){
			$query->where("encuesta_institucion.codigo_estado", Input::get('codigo_estado'));
		}

		$query->orderby('fecha_encuesta', 'desc');

		return $query->get();
	}
}
