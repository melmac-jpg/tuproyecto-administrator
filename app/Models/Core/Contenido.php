<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App;

use TuProyecto;

use App\Models\Seguridad\Usuario;

class Contenido extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.contenido';

	protected $primaryKey = 'codigo_contenido';

	public $timestamps = false;

	public static function getPrivacy($privacy)
	{
		switch ($privacy) :
			case 'private': return 1;
			case 'public': return 2;
			default: return 'Not privacy identified';
		endswitch;
	}

	public static function getArticles()
   	{
   		$articles = [];
		$query = Contenido::query();
		$query->select('contenido.codigo_contenido', 'nombre_contenido','resumen_contenido', 'texto_contenido', 'imagen_contenido','contenido.codigo_usuario',
			'url_contenido','fecha_contenido', 'contador_like', 'contador_comentario', 'imagen_usuario', 'nickname_usuario',
			DB::raw("(CASE usuario.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE nombre_usuario END) as nombre_usuario")
		);

		$query->join('seguridad.usuario', 'contenido.codigo_usuario', '=', 'usuario.codigo_usuario');
		$query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		$query->where('contenido.codigo_estado', '=', Estado::getState('active'));

		// Filters
		switch (Input::get('privacity')) {
		    case Contenido::getPrivacy('private'):
			   	$query->join('core.contenido_institucion', function($join) {
		       		$join->on('contenido.codigo_contenido', '=', 'contenido_institucion.codigo_contenido')
						->where('contenido_institucion.codigo_institucion', '=', 2)
						->where('contenido_institucion.codigo_estado', '=', Estado::getState('active'));
	      		});
	      		$query->join('param.tipo_contenido_insti', function($join) {
		            $join->on('contenido_institucion.codigo_tipo_cont_institucion', '=', 'tipo_contenido_insti.codigo_tipo_cont_institucion')
		                ->where('tipo_contenido_insti.codigo_institucion', '=', 2)
		                ->where('tipo_contenido_insti.codigo_estado', '=', Estado::getState('active'));
		        });
		    	$query->join('core.tipo_contenido', 'tipo_contenido_insti.codigo_tipo_contenido', '=', 'tipo_contenido.codigo_tipo_contenido');
		    break;
		    default:
	      		$query->where('contenido.privacidad_contenido', '=', Contenido::getPrivacy('public'));
		    break;
		}

		if(Input::has('nombre_contenido')) {
			$query->whereRaw("nombre_contenido ilike '%".Input::get('nombre_contenido')."%'");
 		}

		$query->orderBy('contenido.fecha_contenido','desc');
		$query->orderBy('contenido.hora_contenido','desc');

   		// Get total posts
		$total_entries = $query->get()->count();
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $article) {
				$articles[] = Contenido::buildArticle($article);
			}
		}

	  	$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $articles;
   		return $response;
   	}

	/**
	 * Build Article.
	 */
   	public static function buildArticle($article)
   	{
		$object = new \stdClass();

		$object->codigo_contenido = TuProyecto::encryptSrcParams([$article->codigo_contenido]);
		$object->nombre_contenido = $article->nombre_contenido;
		// $object->codigo_tipo_contenido = $article->codigo_tipo_contenido;
		$object->url_contenido = $article->url_contenido;
		// $object->texto_contenido = $article->texto_contenido;
		$object->fecha_contenido = $article->fecha_contenido;
		// $object->url_tipo_contenido = $article->categoria->url_tipo_contenido;
		// $object->nombre_tipo_contenido = $article->categoria->nombre_tipo_contenido;;

		return $object;
   	}
}
