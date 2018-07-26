<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

class Dashboard extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'param.dashboard';

	protected $primaryKey = 'codigo_dashboard';

	public $timestamps = false;
	
}
