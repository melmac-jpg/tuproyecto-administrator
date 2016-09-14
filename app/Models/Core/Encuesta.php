<?php

namespace App\Models\core;

use Illuminate\Database\Eloquent\Model;

class Encuesta extends Model
{
    protected $table = 'core.encuesta';

    protected $primaryKey = 'codigo_encuesta';
}
