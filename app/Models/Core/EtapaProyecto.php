<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input;

class EtapaProyecto extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.etapa_proyecto';

   	protected $primaryKey = 'codigo_etapa_proyecto';

   	public $timestamps = false;

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_etapa_proyecto'	=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getStage($stage)
	{
		$query = EtapaProyecto::query();
		$query->select('codigo_etapa_proyecto', 'nombre_etapa_proyecto', 'descripcionetapa_proyecto', 'codigo_estado');
		$query->where('codigo_etapa_proyecto', '=', $stage);
        $query->where('codigo_estado', Estado::getState('active'));
        $query->where('codigo_institucion', '=', session('institution')->codigo_institucion);
		return $query->first();
	}

	public static function getStages()
    {
        $query = EtapaProyecto::query();
        $query->where('codigo_institucion', '=', session('institution')->codigo_institucion);

		if(Input::has('nombre_etapa_proyecto')) {
			$query->whereRaw("nombre_etapa_proyecto ilike '%".Input::get('nombre_etapa_proyecto')."%'");
		}

		if(Input::has('codigo_estado')) {
			$query->where("codigo_estado", "=", Input::get('codigo_estado'));
		}

        $query->orderby('codigo_etapa_proyecto','asc');
    	return $query->get();
    }
}
