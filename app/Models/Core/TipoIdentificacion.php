<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class TipoIdentificacion extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.tipo_identificacion';

	protected $primaryKey = 'codigo_tipo_identificacion';

	public $timestamps = false;
}
