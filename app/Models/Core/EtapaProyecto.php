<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class EtapaProyecto extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.etapa_proyecto';

   	protected $primaryKey = 'codigo_etapa_proyecto';

	public static function getStages()
    {
        $query = EtapaProyecto::query();
        $query->where('codigo_estado', Estado::getState('active'));
        $query->where('codigo_institucion', '=', session('institution')->codigo_institucion);
        $query->orderby('codigo_etapa_proyecto','asc');
    	return $query->get();
    }
}
