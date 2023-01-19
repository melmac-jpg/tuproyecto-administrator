<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class MentoriaMasiva extends Model
{
	protected $table = 'core.mentorias_masivas';

	protected $primaryKey = 'codigo_mentoria_masiva';


    //relaciones

    public function usuarios()
    {
        return $this->hasMany('App\Models\Seguridad\Usuario', 'seg_codigo_usuario', 'codigo_usuario');
    }
}
