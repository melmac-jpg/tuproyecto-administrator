<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input;

class SectorEconomico extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.sector_economico';

   	protected $primaryKey = 'codigo_sector_economico';

   	public $timestamps = false;

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_sector_economico'	=> 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getIndustry($industry)
	{
		$query = SectorEconomico::query();
		$query->select('codigo_sector_economico', 'nombre_sector_economico', 'codigo_estado');
		$query->where('codigo_sector_economico', '=', $industry);
		return $query->first();
	}

	public static function getIndustries()
	{
		$query = SectorEconomico::query();
		$query->select('codigo_sector_economico', 'nombre_sector_economico', 'codigo_estado');

		if(Input::has('nombre_sector_economico')) {
			$query->whereRaw("nombre_sector_economico ilike '%".Input::get('nombre_sector_economico')."%'");
		}

		if(Input::has('codigo_estado')){
			$query->where('codigo_estado', '=', Input::get('codigo_estado'));
		}

		$query->orderby('nombre_sector_economico', 'asc');

		return $query->get();
	}
}
