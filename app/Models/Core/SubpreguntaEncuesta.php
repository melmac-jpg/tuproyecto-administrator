<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class SubpreguntaEncuesta extends Model
{
	protected $table = 'core.subpregunta_encuesta';

    protected $primaryKey = 'codigo_subpregunta_encuesta';

    public $timestamps = false;
}
