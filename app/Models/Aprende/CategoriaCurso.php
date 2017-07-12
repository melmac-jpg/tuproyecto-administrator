<?php

namespace App\Models\Aprende;

use Illuminate\Database\Eloquent\Model;

class CategoriaCurso extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'aprende.categoria_curso';

   	protected $primaryKey = 'codigo_categoria_curso';

	public $timestamps = false;
}
