<?php

namespace App\Models\Core;

use App\Models\BaseModel;

use DB, Validator;

use App\Models\Core\ClaseTipoEvento;

class Evento extends BaseModel
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.evento';

   	protected $primaryKey = 'codigo_evento';

   	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['nombre_evento', 'descripcion_evento', 'fecha_evento', 'hora_inicio_evento', 'hora_fin_evento', 'codigo_calendario', 'fecha_fin_evento', 'codigo_ciudad', 'codigo_calendario_usuario', 'codigo_privacidad_contenido', 'url_evento_organizador', 'lugar_evento', 'resumen_evento'];

	protected $nullable = ['hora_inicio_evento', 'hora_fin_evento', 'fecha_fin_evento', 'codigo_ciudad'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_evento'			=> 'required|max:100',
			'descripcion_evento'	=> 'required',
			'resumen_evento'	=> 'required',
			'fecha_evento'		=> 'required',
			'codigo_calendario'	=> 'required',
			'codigo_privacidad_contenido'	=> 'required',
			'codigo_tipo_evento_calendario'	=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getEvents(array $filters = [])
	{
		$query = Evento::query();
		$query->join('core.evento_institucion', function ($join){
			$join->on('evento.codigo_evento', '=', 'evento_institucion.codigo_evento')
				->where('evento_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->join('core.tipo_evento_calendario', function($join){
			$join->on('evento_institucion.codigo_tipo_evento_calendario', '=', 'tipo_evento_calendario.codigo_tipo_evento_calendario')
				->where('tipo_evento_calendario.codigo_clase_tipo_evento', '=', ClaseTipoEvento::getClass('platform'));
		});

		if(isset($filters['nombre_evento']) && !empty($filters['nombre_evento'])){
			$query->whereRaw("nombre_evento  ilike '%".$filters['nombre_evento']."%'");
		}

		if(isset($filters['codigo_estado']) && !empty($filters['codigo_estado'])){
			$query->where('evento_institucion.codigo_estado', $filters['codigo_estado']);
		}

		$query->orderBy('fecha_evento', 'desc');
		return $query->get();
	}

	public static function getEvent($event_code)
	{
		$query = Evento::query();
		$query->join('core.evento_institucion', function ($join){
			$join->on('evento.codigo_evento', '=', 'evento_institucion.codigo_evento')
				->where('evento_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		$query->join('core.tipo_evento_calendario', function($join){
			$join->on('evento_institucion.codigo_tipo_evento_calendario', '=', 'tipo_evento_calendario.codigo_tipo_evento_calendario')
				->where('tipo_evento_calendario.codigo_clase_tipo_evento', '=', ClaseTipoEvento::getClass('platform'));
		});

		$query->where('evento.codigo_evento', '=', $event_code);
		return $query->first();
	}

	public static function getEventsList(array $filters = [])
	{
		$query = Evento::query();
		$query->select('evento.codigo_evento as id', DB::raw('initcap(nombre_evento) as text'));
		$query->join('core.evento_institucion', function ($join){
			$join->on('evento.codigo_evento', '=', 'evento_institucion.codigo_evento')
				->where('evento_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});

		// Filters
		if(isset($filters['q']) && !empty($filters['q'])) {
 			$query->whereRaw("nombre_evento ilike '%".$filters['q']."%'");
 		}

		// Order
   		$query->orderBy('nombre_evento','asc');
		return $query->get();
	}

	public function institutions ()
	{
		return $this->hasMany('App\Models\Core\EventoInstitucion', 'codigo_evento', 'codigo_evento');
	}
}
