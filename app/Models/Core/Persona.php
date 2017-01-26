<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Persona extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.persona';

	protected $primaryKey = 'codigo_persona';

	public $timestamps = false;

}
