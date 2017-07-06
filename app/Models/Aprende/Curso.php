<?php

namespace App\Models\Aprende;

use DB, Auth, Input;

use Illuminate\Database\Eloquent\Model, App\Models\Core\Estado, App\Models\Core\PrivacidadContenido;

class Curso extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'aprende.curso';

   	protected $primaryKey = 'codigo_curso';

	public $timestamps = false;

	public static function typeCourse($type) {
    	switch ($type) :
		    case 'course': return 1;
		    case 'webinar': return 2;
		    case 'lecture': return 3;
			default: return 'Not type course identified';
		endswitch;
    }

	public static function getCourses()
   	{
   		$courses = [];
		$query = Curso::query();
		$query->select('curso.codigo_curso', 'nombre_curso', 'imagen_curso', 'descripcion_curso', 'url_curso', 'url_categoria_curso', 'url_tipo_curso', 'url_externa_curso', 'fecha_apertura_curso', 'fecha_cierre_curso', 'codigo_orientacion_curso', 'curso.tipo_curso');
    	$query->join('aprende.categoria_curso', 'curso.codigo_categoria_curso', '=', 'categoria_curso.codigo_categoria_curso');
    	$query->join('aprende.tipo_curso', 'curso.tipo_curso', '=', 'tipo_curso.codigo_tipo_curso');
		$query->join('aprende.curso_institucion', function($join) {
       		$join->on('curso.codigo_curso', '=', 'curso_institucion.codigo_curso')
				->where('curso_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
      	});

 		// Privacy
		$query->where('curso.codigo_privacidad_contenido', PrivacidadContenido::getPrivacy('public'));

		// Filters
		if(Input::has('nombre_curso')) {
 			$query->whereRaw("nombre_curso ilike '%".trim(Input::get('nombre_curso'))."%'");
 		}

		if(Input::has('tipo_curso')) {
 			$query->where('curso.tipo_curso', Input::get('tipo_curso'));
 		}

		if(Input::has('codigo_categoria_curso')) {
 			$query->where("categoria_curso.codigo_categoria_curso", Input::get('codigo_categoria_curso'));
 		}

		if(Input::has('codigo_estado')) {
 			$query->where("curso_institucion.codigo_estado", Input::get('codigo_estado'));
 		}

 		// Order
   		$query->orderBy('curso.codigo_curso','desc');

		// Get total posts
		$total_entries = $query->get()->count();

		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $course) {
				$curso = new \stdClass();
				$curso->codigo_curso = $course->codigo_curso;
				$curso->nombre_curso = $course->nombre_curso;
				$curso->descripcion_curso = $course->descripcion_curso;
				$curso->imagen_curso = $course->imagen_curso;
				$curso->url_curso = $course->url_curso;
				$curso->url_categoria_curso = $course->url_categoria_curso;
				$curso->url_tipo_curso = $course->url_tipo_curso;
				$curso->url_externa_curso = $course->url_externa_curso;
				$curso->codigo_orientacion_curso = $course->codigo_orientacion_curso;
				$curso->fecha_apertura_curso = $course->fecha_apertura_curso;
				$curso->fecha_cierre_curso = $course->fecha_cierre_curso;
				$curso->inscripcion = $course->inscripcion;
				$curso->porcentaje_progreso = $course->porcentaje_progreso;
				$curso->tipo_curso = $course->tipo_curso;
				$courses[] = $curso;
			}
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $courses;
   		return $response;
   	}
}
