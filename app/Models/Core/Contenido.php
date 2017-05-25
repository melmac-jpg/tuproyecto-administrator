<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App;

use TuProyecto, Datatables;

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
		$query = Contenido::query();
		$query->select('codigo_contenido','nombre_contenido');
		$query->where('codigo_institucion', '=', session('institution')->codigo_institucion);

		if(Input::has('nombre_contenido')){
			$query->whereRaw("nombre_contenido ilike '%".trim(Input::get('nombre_contenido'))."%'");
		}

		return Datatables::of($query)
			->addColumn('codigo_contenido', function ($data) {
				return $data->codigo_contenido;
			})
		->make(true);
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
