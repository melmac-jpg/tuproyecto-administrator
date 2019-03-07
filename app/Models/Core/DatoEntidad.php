<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class DatoEntidad extends Model
{
	protected $table = 'core.dato_entidad';

   	protected $primaryKey = 'codigo_dato_entidad';

   	public $timestamps = false;
	
}
