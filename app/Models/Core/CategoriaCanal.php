<?php

namespace App\Models\Core;

use Input;

use App\Models\Core\Estado;

use Illuminate\Database\Eloquent\Model;

class CategoriaCanal extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.categoria_canal';

   	protected $primaryKey = 'codigo_categoria_canal';

   	public $timestamps = false;

	public static function getChannelCategories()
	{
		$query = CategoriaCanal::query();
		$query->select('codigo_categoria_canal', 'nombre_categoria_canal', 'codigo_estado');
		$query->where('codigo_institucion', session('institution')->codigo_institucion);

		if(Input::has('nombre_categoria_canal')){
			$query->whereRaw("nombre_categoria_canal ilike '%".Input::get("nombre_categoria_canal")."%'");
		}

		if(Input::has('codigo_estado')){
			$query->where('codigo_estado', '=', Input::get('codigo_estado'));
		}

		$query->orderby('nombre_categoria_canal', 'desc');
		return $query->get();
	}

	public static function getCategoriesAll()
	{
		$query = CategoriaCanal::query();
		$query->select('codigo_categoria_canal as id', 'nombre_categoria_canal as text');
		$query->where('codigo_institucion', session('institution')->codigo_institucion);

		$query->where('codigo_estado', '=', Estado::getState('active'));

		if(Input::has('q')){
			$query->whereRaw("nombre_categoria_canal ilike '%".Input::get('q')."%'");
		}

		if(Input::has('id')){
			$query->where('codigo_categoria_canal', '=', Input::get('id'));
		}

		$query->orderby('nombre_categoria_canal', 'desc');
		if(empty(Input::get('q')) && empty(Input::has('id'))) {
			return $query->limit( 50 )->get();
		}
		return $query->get();
	}

	public static function getCategoryById($id)
	{
		$query = CategoriaCanal::query();
		$query->select('codigo_categoria_canal', 'nombre_categoria_canal', 'codigo_estado');
		$query->where('codigo_categoria_canal', '=', $id);
		return $query->first();
	}
}
