<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class EntregableAcuerdo extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.entregable_acuerdo';

	protected $primaryKey = 'codigo_entregable_acuerdo';

	public $timestamps = false;
}
