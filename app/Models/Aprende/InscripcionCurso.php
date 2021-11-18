<?php

namespace App\Models\Aprende;

use Illuminate\Database\Eloquent\Model;

use App\Models;

use Validator, TuProyecto, DB, Input, Auth;

class InscripcionCurso extends Model {
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'aprende.inscripcion_curso';

   	protected $primaryKey = 'codigo_inscripcion_curso';

	public $timestamps = false;

	protected $fillable = array(
								'codigo_usuario',
								'codigo_curso',
								'codigo_estado',
								'fecha_inscripcion_curso',
								'hora_inscripcion_curso',
								'porcentaje_progreso',
								'codigo_institucion',
								'fecha_envio_certificado'
							);

    /**
     * Defining Relations
    */
    public function usuario()
    {
        return $this->hasOne('App\Usuario','codigo_usuario','codigo_usuario');
    }
}
