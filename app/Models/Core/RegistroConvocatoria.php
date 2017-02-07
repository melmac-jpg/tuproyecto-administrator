<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class RegistroConvocatoria extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.registro_convocatoria';

	protected $primaryKey = 'codigo_registro_convocatoria';

	public $timestamps = false;

}
