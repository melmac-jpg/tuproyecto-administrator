<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Ciudad extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.ciudad';

   	protected $primaryKey = 'codigo_ciudad';

	public $timestamps = false;
}
