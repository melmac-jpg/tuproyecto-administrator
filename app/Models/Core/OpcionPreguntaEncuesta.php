<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class OpcionPreguntaEncuesta extends Model
{
	protected $table = 'core.opcion_encuesta';

    protected $primaryKey = 'codigo_opcion_encuesta';
}
