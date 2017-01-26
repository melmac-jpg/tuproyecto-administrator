<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use App\Models;

use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

use App\Models\Core\Estado;

class Convocatoria extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.convocatoria';

   	protected $primaryKey = 'codigo_convocatoria';

	public $timestamps = false;


	public static function getCallType($type) {
		switch ($type):
			case 'internal': return 1;
			case 'external': return 2;
			default: return 'Not type identified';
		endswitch;
	}

	public static function getProgram($program) {
		switch ($program):
			case 'invitation_entrepreneurs': return 113;
			case 'award_innova': return 121;
			case 'participants_only': return 122;
			default: return 'Not program identified';
		endswitch;
	}

	public static function getProgramList()
    {
        $cache = sprintf('_%s_%s', 'program_list', session('institution')->codigo_institucion);
        if (Cache::has($cache)) {
            return Cache::get($cache);
        }

        return Cache::rememberForever($cache, function() {
            $query = Convocatoria::query();
            $query->select('convocatoria.codigo_convocatoria as key', 'nombre_convocatoria as value');
            $query->join('core.convocatoria_institucion', function($join) {
                $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                    ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                    ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
            });

			$query->where('convocatoria.codigo_estado', '=', Estado::getState('active'));
			$query->where('convocatoria.tipo_convocatoria', '=', Convocatoria::getCallType('internal'));
            $query->orderby('nombre_convocatoria','asc');
            return $query->get();
        });
    }

	public static function getDataCalls() {

		$calls = [];
        $query = Convocatoria::query();
        $query->select('convocatoria.*','convocatoria.codigo_convocatoria');

		$query->join('core.convocatoria_institucion', function($join) {
       		$join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
				->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
      	});
		$query->where('convocatoria.codigo_estado', '=', Estado::getState('active'));

		// Get total posts
		$total_entries = $query->count();

		// Get posts
        $query->orderby('codigo_convocatoria','desc');
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $call) {
				$calls[] = Convocatoria::buildCall($call);
			}
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $calls;
   		return $response;
	}

	/**
	 * Build Call.
	*/
   	public static function buildCall($call)
   	{
		$object = new \stdClass();
		$object->codigo_convocatoria = $call->codigo_convocatoria;
		$object->codigo_encuesta = $call->codigo_encuesta;
		$object->nombre_convocatoria = $call->nombre_convocatoria;
		$object->contador_inscritos = $call->contador_inscritos;
		$object->descripcion_convocatoria = $call->descripcion_convocatoria;
		$object->terminos_convocatoria = $call->terminos_convocatoria;
		$object->imagen_convocatoria = $call->imagen_convocatoria;
		$object->url_convocatoria = $call->url_convocatoria;
		$object->codigo_orientacion_convocatoria = $call->codigo_orientacion_convocatoria;
		$object->phases = Fase::getPhaseProgram($call->codigo_convocatoria);

		return $object;
   	}
}
