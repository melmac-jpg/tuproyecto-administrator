<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class TipoEventoCalendario extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.tipo_evento_calendario';

   	protected $primaryKey = 'codigo_tipo_evento_calendario';

	public $timestamps = false;

}
