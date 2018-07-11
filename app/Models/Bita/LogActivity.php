<?php

namespace App\Models\Bita;

use DB;

use App\Models\Seguridad\Usuario;

use Spatie\Activitylog\Models\Activity;

class LogActivity extends Activity
{
    protected $table = 'bita.activity_log';

	public static function getActivitiesList(array $filters = [])
	{
		$query = LogActivity::query();
		$query->select('activity_log.*', 'usuario.codigo_usuario',
			DB::raw("initcap( (usuario.nombre_usuario || ' ' || persona.primer_apellido_persona || ' ' || persona.segundo_apellido_persona) ) as nombre_usuario"));
		$query->join('seguridad.usuario', 'activity_log.causer_id', '=', 'usuario.codigo_usuario');
		$query->join('core.persona','usuario.codigo_usuario','=','persona.codigo_usuario');
		$query->where('activity_log.codigo_institucion', '=', session('institution')->codigo_institucion);

		if(isset($filters['causer']) && !empty($filters['causer'])){
			$query->where('causer_id', '=', $filters['causer']);
		}

		if(isset($filters['subject']) && !empty($filters['subject'])){
			$query->where('subject_id', '=', $filters['subject']);
		}

		$total_entries = $query->count();

		$query->orderBy('created_at', 'desc');
		$data = $query->skip($filters['offset'])->take($filters['limit'])->get();

		// foreach ($data as $item) {
		// 	$s = trans($item->description, $item->changes()['attributes']);
		// 	foreach ($item->changes()['attributes'] as $field => $value) {
		// 		$s .= trans('activitylog.field_change', ['field' => $field, 'old_value' => $item->changes()['old'][$field], 'new_value' => $item->changes()['attributes'][$field]]);
		// 	}

		// 	// @foreach($activityLog->changes['attributes'] as $field => $value)
		// 	//     {{ trans('activitylog.field_change', ['field' => $field, 'old_value' => $activityLog->changes['old'][$field], 'new_value' => $activityLog->changes['attributes'][$key]]) }}
		// 	// @endforeach
		// 	dd($s);
		// 	// $item->description = trans($item->description, $item->changes()['attributes']);
		// 	// dd($item->description);
		// }

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $data;
		return $response;
	}
}
