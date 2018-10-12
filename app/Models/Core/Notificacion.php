<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Notificacion extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.notificacion';

	protected $primaryKey = 'codigo_notificacion';

	public $timestamps = false;
}
