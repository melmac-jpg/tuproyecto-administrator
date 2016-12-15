<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

use App\Models\Core\Estado;

class CategoriaProducto extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.categoria_producto';

	protected $primaryKey = 'codigo_categoria_producto';

	public $timestamps = false;

	public static function getCategorylist()
    {
        $cache = sprintf('_%s_%s', 'categories_product_list', session('institution')->codigo_institucion);
        if (Cache::has($cache)) {
            return Cache::get($cache);    
        }
        return Cache::rememberForever($cache, function() {
            $query = CategoriaProducto::query();
            $query->select('categoria_producto_insti.codigo_categoria_prod_insti', 'nombre_categoria_producto');
            $query->join('core.categoria_producto_insti', function($join) {
                $join->on('categoria_producto.codigo_categoria_producto', '=', 'categoria_producto_insti.codigo_categoria_producto')
                    ->where('categoria_producto_insti.codigo_institucion', '=', session('institution')->codigo_institucion)
                    ->where('categoria_producto_insti.codigo_estado', '=', Estado::getState('active'));
            }); 
            $query->orderby('nombre_categoria_producto','asc');
            return $query->get();
        });
    }

	public static function getCategories($register = null)
    {
        $categories = [];
        $query = CategoriaProducto::query();
        $query->select('categoria_producto.codigo_categoria_producto','categoria_producto_insti.codigo_categoria_prod_insti', 'nombre_categoria_producto','recom_producto_eval.codigo_categoria_producto as cod_categoria'
        	);
        $query->join('core.categoria_producto_insti', function($join) {
            $join->on('categoria_producto.codigo_categoria_producto', '=', 'categoria_producto_insti.codigo_categoria_producto')
                ->where('categoria_producto_insti.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('categoria_producto_insti.codigo_estado', '=', Estado::getState('active'));
        }); 


        $query->leftjoin('core.recom_producto_eval', function($join) use($register){
			$join->on('recom_producto_eval.codigo_categoria_producto', '=', 'categoria_producto_insti.codigo_categoria_producto')
				->where('recom_producto_eval.codigo_registro_fase_usuario', '=', $register);
        });


        // Get total posts
        $query->orderby('codigo_categoria_prod_insti','asc');

        // Get posts
		$data = $query->get();
		if(count($data) > 0) {
			foreach ($data as $recom) {
				$categories[] = CategoriaProducto::buildCategory($recom);
			}
		}
		return $categories;
    
    }

    /**
	 * Build Category.
	*/
   	public static function buildCategory($category)
   	{
		$object = new \stdClass();
		$object->codigo_categoria_producto =  $category->codigo_categoria_producto;
		$object->nombre_categoria_producto = $category->nombre_categoria_producto;
		$object->cod_categoria = $category->cod_categoria;

		return $object;
   	}


}
