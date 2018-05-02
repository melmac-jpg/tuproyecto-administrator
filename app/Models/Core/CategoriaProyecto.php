<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input;

class CategoriaProyecto extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.categoria_proyecto';

	protected $primaryKey = 'codigo_categoria_proyecto';

	public $timestamps = false;

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_categoria_proyecto'	=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getIndustry($category)
	{
		$query = CategoriaProyecto::query();
		$query->select('codigo_categoria_proyecto', 'nombre_categoria_proyecto', 'descripcion_categoria_proyecto', 'codigo_estado', 'codigo_institucion');
		$query->where('codigo_categoria_proyecto', '=', $category);
		return $query->first();
	}

	public static function getIndustries()
	{
		$query = CategoriaProyecto::query();
		$query->select('codigo_categoria_proyecto', 'nombre_categoria_proyecto', 'descripcion_categoria_proyecto', 'codigo_estado', 'codigo_institucion');
		$query->where('codigo_institucion', '=', session('institution')->codigo_institucion);

		if(Input::has('nombre_categoria_proyecto')){
			$query->whereRaw("nombre_categoria_proyecto ilike '%".Input::get('nombre_categoria_proyecto')."%'");
		}

		if(Input::get('codigo_estado')){
			$query->where('codigo_estado', '=', Input::get('codigo_estado'));
		}

		$query->orderby('nombre_categoria_proyecto', 'asc');
		return $query->get();
	}
}
