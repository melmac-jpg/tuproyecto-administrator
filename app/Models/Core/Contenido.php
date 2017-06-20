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

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['codigo_institucion', 'codigo_estado', 'codigo_usuario', 'nombre_contenido', 'resumen_contenido', 'texto_contenido', 'imagen_contenido', 'fecha_contenido', 'hora_contenido', 'url_contenido', 'fuente_contenido', 'privacidad_contenido', 'landing_contenido', 'contador_like', 'contador_comentario', 'sync_algolia'];

	/**
	* Valid create agreement.
	*/
	public function isValid($data)
	{
		$rules = [
			'codigo_institucion' 	=> 'required|numeric',
			'codigo_estado' 		=> 'required|numeric',
			'codigo_usuario' 		=> 'required|numeric',
			'nombre_contenido'		=> 'required',
			'resumen_contenido'		=> 'required',
			'texto_contenido' 		=> 'required',
			'imagen_contenido' 		=> 'required',
			'fecha_contenido' 		=> 'required|date_format:Y-m-d',
			'hora_contenido' 		=> 'required|date_format:H:m:s',
			'url_contenido' 		=> 'required',
			'privacidad_contenido'	=> 'required',
			'landing_contenido' 	=> 'required|boolean',
			'contador_like' 		=> 'required',
			'contador_comentario' 	=> 'required',
			'sync_algolia' 			=> 'required',
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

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
		$query->select('contenido.codigo_contenido', 'nombre_contenido', 'imagen_contenido', 'texto_contenido', 'resumen_contenido', 'fecha_contenido', 'hora_contenido');
		$query->join('core.contenido_institucion', function($join){
			$join->on('contenido.codigo_contenido', '=', 'contenido_institucion.codigo_contenido')
				->where('contenido_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('contenido_institucion.codigo_estado', '=', Estado::getState('active'));
		});

		if(Input::has('nombre_contenido')){
			$query->whereRaw("nombre_contenido ilike '%".trim(Input::get('nombre_contenido'))."%'");
		}

		// Get total posts
		$total_entries = $query->get()->count();

		// Get posts
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $data;

		return $response;
   	}

	public static function getArticle($codigo_contenido)
	{
		$query = Contenido::query();
		$query->select('contenido.codigo_contenido', 'nombre_contenido', 'resumen_contenido', 'texto_contenido', 'url_contenido', 'fuente_contenido', 'contenido.landing_contenido', 'privacidad_contenido', 'codigo_tipo_cont_institucion', 'nombre_tipo_contenido', 'imagen_contenido');
		$query->join('core.contenido_institucion', function($join){
			$join->on('contenido.codigo_contenido', '=', 'contenido_institucion.codigo_contenido')
				->where('contenido_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('contenido_institucion.codigo_estado', '=', Estado::getState('active'));
		});
		$query->join('core.tipo_contenido', 'contenido_institucion.codigo_tipo_cont_institucion', '=', 'tipo_contenido.codigo_tipo_contenido');

		$query->where('contenido.codigo_contenido', '=', $codigo_contenido);
		return $query->first();
	}
}
