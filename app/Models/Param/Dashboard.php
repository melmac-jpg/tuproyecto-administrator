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
			'name' => 'Eventos',
			'type' => 'pie',
			'data' => [
				transtp('dashboard.events.course') => $data->eventos_curso,
				transtp('dashboard.events.expired') => $data->eventos_vencidos
			],
			'colors' => [
				'#272275', '#6C181E'
			]
		];

		// array convocatorias
		$newData['convocatorias'] = [
			'name' => 'Convocatorias',
			'type' => 'bar',
			'data' => [
				transtp('dashboard.programs.open') => $data->convocatorias_abiertas,
				transtp('dashboard.programs.closed') => $data->convocatorias_cerradas
			],
			'colors' => [
				'#3B9B88'
			]
		];

		return $newData;
	}
}
