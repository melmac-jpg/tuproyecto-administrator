<?php

namespace App\Models\core;

use Illuminate\Database\Eloquent\Model;

class UsuarioEncuesta extends Model
{
    protected $table = 'core.usuario_encuesta';

    public $incrementing = false;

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
