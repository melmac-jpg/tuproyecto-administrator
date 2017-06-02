<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App;

use TuProyecto, Datatables;

use App\Models\Seguridad\Usuario;

class Contenido extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.contenido';

	protected $primaryKey = 'codigo_contenido';

	public $timestamps = false;

	public static function getPrivacy($privacy)
	{
		switch ($privacy) :
			case 'private': return 1;
			case 'public': return 2;
			default: return 'Not privacy identified';
		endswitch;
	}

	public static function getArticles()
   	{
		$query = Contenido::query();
		$query->select('contenido.codigo_contenido','nombre_contenido');
		$query->join('core.contenido_institucion', function($join){
			$join->on('contenido.codigo_contenido', '=', 'contenido_institucion.codigo_contenido')
				->where('contenido_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('contenido_institucion.codigo_estado', '=', Estado::getState('active'));
		});

		if(Input::has('nombre_contenido')){
			$query->whereRaw("nombre_contenido ilike '%".trim(Input::get('nombre_contenido'))."%'");
		}

		return Datatables::of($query)
		->make(true);
   	}
}
