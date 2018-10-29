<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Persona extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.persona';

	protected $primaryKey = 'codigo_persona';

	public $timestamps = false;

	protected $fillable = ['primer_apellido_persona', 'segundo_apellido_persona', 'genero_persona', 'estado_civil_persona', 'codigo_nivel_educacion', 'codigo_profesion_persona', 'codigo_ocupacion_persona'];

	public function economicsectors()
    {
        return $this->belongsToMany('App\Models\Core\SectorEconomico', 'core.sector_economico_persona', 'codigo_persona', 'codigo_sector_economico');
    }

}
