<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class TipoIdentificacion extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.tipo_identificacion';

	protected $primaryKey = 'codigo_tipo_identificacion';

	public $timestamps = false;

	public static function identificationType()
	{
		$query = TipoIdentificacion::query();
		$query->select('tipo_id_institucion.codigo_tipo_identificacion', 'nombre_tipo_identificacion');
		$query->join('core.tipo_id_institucion', function($join){
			$join->on('tipo_identificacion.codigo_tipo_identificacion', '=', 'tipo_id_institucion.codigo_tipo_identificacion')
			->where('tipo_id_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
		});
		$query->orderby('nombre_tipo_identificacion', 'asc');
		return $query->get();
	}
}
