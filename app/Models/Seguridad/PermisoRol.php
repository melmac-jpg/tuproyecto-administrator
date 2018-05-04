<?php

namespace App\Models\Seguridad;

use Illuminate\Database\Eloquent\Model;

use Spatie\Activitylog\Traits\LogsActivity;

class PermisoRol extends Model
{
    use LogsActivity;

	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'seguridad.permiso_rol';

	protected $primaryKey = 'codigo_permiso_rol';

	public $timestamps = false;

    public $logFillable = true;
}
