<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class MentoriaMasiva extends Model
{
	protected $table = 'core.mentorias_masivas';

	protected $primaryKey = 'codigo_mentoria_masiva';

    public function asesorias()
    {
        return $this->hasMany('App\Models\Core\Asesoria', 'codigo_asesoria', 'codigo_asesoria');
    }

    public function usuarios()
    {
        return $this->hasMany('App\Models\Seguridad\Usuario', 'seg_codigo_usuario', 'codigo_usuario');
    }
}
