<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class UsuarioEncuesta extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.usuario_encuesta';

   	protected $primaryKey = 'codigo_usuario_encuesta';

	public $timestamps = false;

    public static function getUserSurvey($user_code, $survey_code)
    {
    	return UsuarioEncuesta::select('usuario_encuesta.*')
            ->where('codigo_usuario', '=', $user_code)
            ->where('codigo_encuesta', '=', $survey_code)
            // ->where('codigo_estado', '=', Estado::getState('active'))
            ->first();
    }
}
