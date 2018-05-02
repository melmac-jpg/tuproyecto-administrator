<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class SectorEconomico extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.sector_economico';

   	protected $primaryKey = 'codigo_sector_economico';
}
