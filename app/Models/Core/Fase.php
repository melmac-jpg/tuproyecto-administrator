<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Fase extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.fase';

   	protected $primaryKey = 'codigo_fase';
}
