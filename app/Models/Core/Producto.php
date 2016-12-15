<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

use App\Models\Core\Estado;

class Producto extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.producto';

	protected $primaryKey = 'codigo_producto';

	public $timestamps = false;


	public static function getDataProducts() {

		$products = [];
        $query = Producto::query();
        $query->select('producto.*', 'nombre_estado', 'nombre_categoria_producto');

      	$query->join('core.producto_institucion', function($join) {
       		$join->on('producto.codigo_producto', '=', 'producto_institucion.codigo_producto')
				->where('producto_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
				->where('producto_institucion.codigo_estado', '=', Estado::getState('active'));
      	});

      	$query->join('core.categoria_producto_insti', function($join) {
            $join->on('producto.codigo_categoria_prod_insti', '=', 'categoria_producto_insti.codigo_categoria_prod_insti')
                ->where('categoria_producto_insti.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('categoria_producto_insti.codigo_estado', '=', Estado::getState('active'));
        });

        $query->join('core.categoria_producto', 'categoria_producto_insti.codigo_categoria_producto', '=', 'categoria_producto.codigo_categoria_producto');


      	$query->join('core.estado', 'producto.codigo_estado', '=', 'estado.codigo_estado');

		$query->where('producto.codigo_estado', '=', Estado::getState('active'));


		if(Input::has('nombre_producto')) {
            $query->whereRaw("nombre_producto ilike '%".Input::get('nombre_producto')."%'");
        }

		if(Input::has('category')){
			$query->where('categoria_producto_insti.codigo_categoria_prod_insti', Input::get('category'));
		}

		if(Input::has('estado')){
			$query->where('producto.codigo_estado', Input::get('estado'));
		}

		// Get total posts
		$total_entries = $query->count();

		// Get posts
        $query->orderby('codigo_producto','desc');
		$data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

		if(count($data) > 0) {
			foreach ($data as $product) {
				$products[] = Producto::buildProducts($product);
			}
		}

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $products;
   		return $response;
	}

	/**
	 * Build Product.
	*/
   	public static function buildProducts($product)
   	{
		$object = new \stdClass();
		$object->codigo_producto = $product->codigo_producto;
		$object->nombre_producto = $product->nombre_producto;
		$object->nombre_estado = $product->nombre_estado;
		$object->nombre_categoria_producto = $product->nombre_categoria_producto;

		return $object;
   	}
}
