<?php

namespace App\Models\Core;

use Validator;
use Illuminate\Database\Eloquent\Model;

class UsuarioAcuerdo extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.usuario_acuerdo';

	protected $primaryKey = 'codigo_usuario_acuerdo';

	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['nombre_usuario_acuerdo', 'cargo_usuario_acuerdo', 'correo_usuario_acuerdo'];

	/**
	* Valid create agreement.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_usuario_acuerdo' 			=> 'required',
			'cargo_usuario_acuerdo' 			=> 'required',
			'correo_usuario_acuerdo' 			=> 'required|email',
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}
}
