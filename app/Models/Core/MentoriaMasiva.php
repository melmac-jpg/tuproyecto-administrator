<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class MentoriaMasiva extends Model
{
	protected $table = 'core.mentorias_masivas';

	protected $primaryKey = 'codigo_mentoria_masiva';


    //relaciones

    public function usuario()
    {
        return $this->hasOne('App\Models\Seguridad\Usuario', 'codigo_usuario', 'seg_codigo_usuario');
    }
}
