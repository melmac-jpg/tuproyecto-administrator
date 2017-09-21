<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class TipoEncuesta extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.tipo_encuesta';

	protected $primaryKey = 'codigo_tipo_encuesta';

	public $timestamps = false;

	public static function getForms()
	{
		// $query = TipoEncuesta::query();
		// $query
	}
}
