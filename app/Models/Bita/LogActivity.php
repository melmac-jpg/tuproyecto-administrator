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
		$response = new \stdClass();
		$query = LogActivity::query();
		$query->select('description', 'properties', 'created_at', 'usuario.codigo_usuario',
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

		if(isset($filters['permissions']) && !empty($filters['permissions'])){
			$query->orWhereIn('subject_id', $filters['permissions']);
		}

		if(!is_null($query)){
			$query->orderBy('created_at', 'desc');
			$total_entries = $query->count();
			$data = $query->skip($filters['offset'])->take($filters['limit'])->get();
			$response->total_entries = $total_entries;
			$response->items = $data;
		}

		return $response;
	}
}
