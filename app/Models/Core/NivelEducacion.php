<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class NivelEducacion extends Model
{
    protected $table = 'core.nivel_educacion';

    protected $primaryKey = 'codigo_nivel_educacion';

    public $timestamps = false;

    public static function levelsEducation()
    {
        $query = NivelEducacion::query();
        $query->select('codigo_nivel_educacion', 'nombre_nivel_educacion');
        $query->orderby('orden_nivel_educacion', 'asc');
        return $query->get();
    }

}
