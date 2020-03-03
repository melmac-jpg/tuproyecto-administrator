<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

class ParametroModulo extends Model
{
    protected $table = 'param.parametro_modulo';

	protected $primaryKey = 'codigo_institucion';

	public $timestamps = false;
}
