<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class CategoriaProceso extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.categoria_proceso';

   	protected $primaryKey = 'codigo_categoria_proceso';

	public $timestamps = false;

	public static function getProcessCategory() {
		$query = CategoriaProceso::query();
		$query->select('codigo_cat_proceso_insti','nombre_categoria_proceso');
		$query->join('core.categoria_proceso_insti', function($join) {
			$join->on('categoria_proceso.codigo_categoria_proceso', '=', 'categoria_proceso_insti.codigo_categoria_proceso')
				->where('categoria_proceso_insti.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('categoria_proceso_insti.codigo_estado', '=', Estado::getState('active'));
		});
		$query->orderby('nombre_categoria_proceso', 'asc');
		return $query->get();
	}
}
