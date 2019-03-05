<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class ItemEvaluacionEmprendimiento extends Model
{
    
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.item_evaluacion_emprendimiento';

	protected $primaryKey = 'codigo_item_evaluacion';
	
	public $timestamps = false;
}
