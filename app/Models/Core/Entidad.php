<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class Entidad extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.entidad';

   	protected $primaryKey = 'codigo_entidad';

   	public $timestamps = false;

	public static function getEntity($entity)
	{
		$query = Entidad::query();
		$query->join('seguridad.usuario', 'entidad.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->where('entidad.codigo_usuario', '=', $entity);
		return $query->first();
	}
}
