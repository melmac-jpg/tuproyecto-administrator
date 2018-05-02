<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input;

class CategoriaProceso extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.categoria_proceso';

   	protected $primaryKey = 'codigo_categoria_proceso';

   	public $timestamps = false;

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_categoria_proceso'	=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getCategory($category)
	{
		$query = CategoriaProceso::query();
		$query->select('codigo_categoria_proceso', 'nombre_categoria_proceso', 'descripcion_categoria_proceso');
		$query->where('codigo_categoria_proceso', '=', $category);
		return $query->first();
	}

	public static function getProcessCategory()
	{
		$query = CategoriaProceso::query();
		$query->select('codigo_cat_proceso_insti', 'categoria_proceso.codigo_categoria_proceso', 'nombre_categoria_proceso', 'descripcion_categoria_proceso', 'codigo_estado');
		$query->join('core.categoria_proceso_insti', function($join) {
			$join->on('categoria_proceso.codigo_categoria_proceso', '=', 'categoria_proceso_insti.codigo_categoria_proceso')
				->where('categoria_proceso_insti.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		if(Input::has('nombre_categoria_proceso')){
			$query->whereRaw("nombre_categoria_proceso ilike '%".Input::get('nombre_categoria_proceso')."%'");
		}

		if(Input::has('codigo_estado')){
			$query->where('categoria_proceso_insti.codigo_estado', '=', Input::get('codigo_estado'));
		}else{
			$query->where('categoria_proceso_insti.codigo_estado', '=', Estado::getState('active'));
		}

		$query->orderby('nombre_categoria_proceso', 'asc');
		return $query->get();
	}
}
