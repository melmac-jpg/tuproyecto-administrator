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

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['nombre_encuesta', 'label_boton_finalizar_encuesta', 'codigo_tipo_encuesta', 'codigo_orientacion_encuesta', 'codigo_privacidad_contenido', 'tipo_paginacion_encuesta', 'color_encuesta', 'color_fondo_encuesta', 'descripcion_encuesta', 'imagen_encuesta', 'respuesta_encuesta'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_encuesta'				=> 'required',
			'codigo_tipo_encuesta'			=> 'required',
			'codigo_orientacion_encuesta'	=> 'required',
			'codigo_privacidad_contenido' 	=> 'required',
			// 'tipo_paginacion_encuesta' 		=> 'required',
			'descripcion_encuesta'			=> 'required',
			'respuesta_encuesta'			=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	/**
	* Pagination type
	*
	* @var array
	*/
	public static $pagination = [1 => 'Preguntas', 2  => 'Grupos'];

	public static function getPagination($pagination){
		switch ($pagination) {
			case 'questions': return 1;
			case 'groups': return 2;
			default: return 'Not pagination identified';
		}
	}

	public static function getFormsAlls()
	{
		$query = Formulario::query();
		$query->select('encuesta.codigo_encuesta', 'nombre_encuesta', 'descripcion_encuesta', 'encuesta_institucion.codigo_estado');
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

	public static function getForm($id)
	{
		$query = Formulario::query();
		$query->select('encuesta.codigo_encuesta', 'nombre_encuesta', 'descripcion_encuesta', 'encuesta_institucion.codigo_estado', 'codigo_tipo_encuesta', 'codigo_orientacion_encuesta', 'clase_encuesta', 'label_boton_finalizar_encuesta', 'color_fondo_encuesta', 'color_encuesta', 'imagen_encuesta', 'codigo_privacidad_contenido', 'cancelar_encuesta', 'tipo_paginacion_encuesta', 'codigo_version_encuesta', 'respuesta_encuesta', 'paginacion_encuesta');
		$query->join('core.encuesta_institucion', function ($join){
			$join->on('encuesta.codigo_encuesta', '=', 'encuesta_institucion.codigo_encuesta')
				->where('encuesta_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->where('encuesta.codigo_encuesta', '=', $id);
		return $query->first();
	}
}
