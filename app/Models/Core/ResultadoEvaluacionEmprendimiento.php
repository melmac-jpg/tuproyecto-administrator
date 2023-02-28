<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

//use App\ResultadoEvaluacionEmprendimiento;

class ResultadoEvaluacionEmprendimiento extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.resultado_evaluacion_emprendimiento';

	protected $primaryKey = 'codigo_resultado_evaluacion';

	public $timestamps = false;

}
