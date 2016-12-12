<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class GrupoItemEval extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.grupo_item_eval';

	protected $primaryKey = 'codigo_grupo_item_eval';
	
	public $timestamps = false;
}
