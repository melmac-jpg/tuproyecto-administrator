<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class NivelEducacion extends Model
{
    protected $table = 'core.nivel_educacion';

    protected $primaryKey = 'codigo_nivel_educacion';

    public $timestamps = false;

}
