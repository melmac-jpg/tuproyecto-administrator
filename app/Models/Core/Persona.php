<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use App\Models\BaseModel;

class Persona extends BaseModel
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

	/**
	 * The attributes nulleables from the model.
	 *
	 * @var array
	 */
	protected $nullable = ['codigo_nivel_educacion', 'codigo_profesion_persona', 'codigo_ocupacion_persona'];

	public function economicsectors()
    {
        return $this->belongsToMany('App\Models\Core\SectorEconomico', 'core.sector_economico_persona', 'codigo_persona', 'codigo_sector_economico');
    }

}
