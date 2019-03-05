<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class SubpreguntaEncuesta extends Model
{
	protected $table = 'core.subpregunta_encuesta';

    protected $primaryKey = 'codigo_subpregunta_encuesta';

    public $timestamps = false;

	public static function getSubquestion(array $filters = [], PreguntaEncuesta $question, $option)
	{
		$query = SubpreguntaEncuesta::query();
		$query->where('codigo_pregunta_encuesta', '=', $question->codigo_pregunta_encuesta);
		$query->where('codigo_estado', '=', Estado::getState('active'));
		$query->where('codigo_version_encuesta', '=', $filters['codigo_version_encuesta']);
		$query->where('codigo_opcion_encuesta', '=', $option);
		$query->first();
	}
}
