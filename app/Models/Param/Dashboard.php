<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

class Dashboard extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'param.dashboard';

   	protected $primaryKey = 'codigo_dashboard';

   	public $timestamps = false;

	public static function data(array $filters = [])
	{
		$newData = [];
		$query = Dashboard::query();
		$query->where('codigo_institucion', session('institution')->codigo_institucion);

		$data = $query->first();

		// array eventos
		$newData['eventos'] = [
			'curso' => $data->eventos_curso,
			'vencidos' => $data->eventos_vencidos
		];

		return $newData;
	}
}
