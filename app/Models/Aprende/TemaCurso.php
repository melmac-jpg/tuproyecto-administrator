<?php

namespace App\Models\Aprende;

use Validator, Input;

use Illuminate\Database\Eloquent\Model;
use App\Models\Core\Estado;

class TemaCurso extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'aprende.tema_curso';

   	protected $primaryKey = 'codigo_tema_curso';

	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['codigo_curso', 'nombre_tema_curso', 'objetivo_tema_curso', 'url_tema_curso'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'codigo_curso'					=> 'required',
			'nombre_tema_curso'				=> 'required',
			'objetivo_tema_curso' 			=> 'required',
			'url_tema_curso' 				=> 'required',
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function urlValidation()
	{
		$query = TemaCurso::query();
		$query->where('codigo_curso', Input::get('codigo_curso'));
		$query->where('url_tema_curso', '=', Input::get('url_tema_curso'));
		// $query->where('codigo_estado', '=', Estado::getState('active'));
		return $query->first();
	}

	public static function getThemesCourse($course)
	{
		$query = TemaCurso::query();
		$query->where('codigo_curso', $course);
		// $query->where('codigo_estado', '=', Estado::getState('active'));
		$query->orderby('nombre_tema_curso', 'asc');
		$data = $query->get();
		return $data;

		// Get total posts
		$total_entries = $query->get()->count();

		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		// $response = new \stdClass();
		// $response->total_entries = $total_entries;
		// $response->items = $data;
  //  		return $response;
	}
}
