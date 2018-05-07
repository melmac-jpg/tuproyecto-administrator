<?php

namespace App\Models\Aprende;

use DB, Auth, Validator;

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

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['nombre_curso', 'descripcion_curso', 'fecha_apertura_curso', 'fecha_cierre_curso', 'codigo_categoria_curso', 'imagen_curso', 'codigo_orientacion_curso',  'codigo_privacidad_contenido', 'tipo_curso'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'nombre_curso'					=> 'required|max:100',
			'descripcion_curso'				=> 'required',
			'fecha_apertura_curso' 			=> 'required',
			'fecha_cierre_curso' 			=> 'required',
			'codigo_categoria_curso' 		=> 'required',
			'imagen_curso'					=> 'required',
			'codigo_orientacion_curso'		=> 'required',
			'codigo_privacidad_contenido'	=> 'required',
			'tipo_curso' 					=> 'required',
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function typeCourse($type) {
    	switch ($type) :
		    case 'course': return 1;
		    case 'webinar': return 2;
		    case 'lecture': return 3;
			default: return 'Not type course identified';
		endswitch;
    }

	public static function getCourses(array $filters = [])
   	{
		$query = Curso::query();
		$query->select('curso.codigo_curso', 'nombre_curso', 'imagen_curso', 'descripcion_curso', 'url_curso', 'url_categoria_curso', 'url_tipo_curso', 'url_externa_curso', 'fecha_apertura_curso', 'fecha_cierre_curso', 'codigo_orientacion_curso', 'curso.tipo_curso', 'tipo_curso.nombre_tipo_curso', 'codigo_privacidad_contenido', 'curso.codigo_categoria_curso', 'categoria_curso.nombre_categoria_curso', 'curso_institucion.codigo_estado');
    	$query->join('aprende.categoria_curso', 'curso.codigo_categoria_curso', '=', 'categoria_curso.codigo_categoria_curso');
    	$query->join('aprende.tipo_curso', 'curso.tipo_curso', '=', 'tipo_curso.codigo_tipo_curso');
		$query->join('aprende.curso_institucion', function($join) {
       		$join->on('curso.codigo_curso', '=', 'curso_institucion.codigo_curso')
				->where('curso_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
      	});

		// Filters
		if(isset($filters['nombre_curso']) && !empty($filters['nombre_curso'])) {
 			$query->whereRaw("curso.nombre_curso ilike '%".$filters['nombre_curso']."%'");
 		}

		if(isset($filters['tipo_curso']) && !empty($filters['tipo_curso'])) {
 			$query->where('curso.tipo_curso', $filters['tipo_curso']);
 		}

		if(isset($filters['codigo_categoria_curso']) && !empty($filters['codigo_categoria_curso'])) {
 			$query->where("categoria_curso.codigo_categoria_curso", $filters['codigo_categoria_curso']);
 		}

		if(isset($filters['codigo_estado']) && !empty($filters['codigo_estado'])) {
 			$query->where("curso_institucion.codigo_estado", $filters['codigo_estado']);
 		}

		// Privacy
		if(isset($filters['codigo_privacidad_contenido']) && !empty($filters['codigo_privacidad_contenido'])){
			$query->where('curso.codigo_privacidad_contenido', $filters['codigo_privacidad_contenido']);
		}

 		// Order
   		$query->orderBy('curso_institucion.codigo_estado','asc');
		$query->orderBy('curso.codigo_curso','desc');
   		$query->orderBy('curso.fecha_registro_curso','asc');

		// Get total posts
		$total_entries = $query->get()->count();

		$data = $query->skip($filters['offset'])->take($filters['limit'])->get();

		$response = new \stdClass();
		$response->total_entries = $data->count() > 0 ? $total_entries: 0;
		$response->items = $data;
   		return $response;
   	}

	public static function getCourse($course_code)
   	{
		$query = Curso::query();
		$query->select('curso.codigo_curso', 'nombre_curso', 'imagen_curso', 'descripcion_curso', 'url_curso', 'url_categoria_curso', 'url_tipo_curso', 'url_externa_curso', 'fecha_apertura_curso', 'fecha_cierre_curso', 'codigo_orientacion_curso', 'curso.tipo_curso', 'tipo_curso.url_tipo_curso', 'codigo_privacidad_contenido', 'curso.codigo_categoria_curso', DB::raw('lower(categoria_curso.nombre_categoria_curso) as nombre_categoria_curso'), 'curso_institucion.codigo_estado', 'curso_institucion.codigo_institucion', 'contador_inscritos', 'curso_gratis');
    	$query->join('aprende.categoria_curso', 'curso.codigo_categoria_curso', '=', 'categoria_curso.codigo_categoria_curso');
    	$query->join('aprende.tipo_curso', 'curso.tipo_curso', '=', 'tipo_curso.codigo_tipo_curso');
		$query->join('aprende.curso_institucion', function($join) {
       		$join->on('curso.codigo_curso', '=', 'curso_institucion.codigo_curso')
				->where('curso_institucion.codigo_institucion', '=', session('institution')->codigo_institucion);
      	});

		$query->where('curso.codigo_curso', $course_code);

   		return $query->first();
   	}

	public static function getCoursesList(array $filters = [])
	{
		$query = Curso::query();
		$query->select('curso.codigo_curso as id', DB::raw('initcap(nombre_curso) as text'));
		$query->join('aprende.curso_institucion', function($join) {
       		$join->on('curso.codigo_curso', '=', 'curso_institucion.codigo_curso')
				->where('curso_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('curso_institucion.codigo_estado', '=', Estado::getState('active'));
      	});

		// Filters
		if(isset($filters['q']) && !empty($filters['q'])) {
 			$query->whereRaw("nombre_curso ilike '%".$filters['q']."%'");
 		}

		// Order
   		$query->orderBy('nombre_curso','asc');
		return $query->get()->take(50);
	}

	/**
	 * Get the institutions course for the blog post.
	 */
	public function institutions()
	{
		return $this->hasMany('App\Models\Aprende\CursoInstitucion', 'codigo_curso', 'codigo_curso');
	}

	/**
	 * Get the institutions course for the blog post.
	 */
	public function themes()
	{
		return $this->hasMany('App\Models\Aprende\TemaCurso', 'codigo_curso', 'codigo_curso');
	}
}
