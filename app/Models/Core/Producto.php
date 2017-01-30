<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

use Datatables;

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


		if(Input::has('name_product')) {
            $query->whereRaw("nombre_producto ilike '%".trim(Input::get('name_product'))."%'");
        }

		if(Input::has('category')){
			$query->where('categoria_producto_insti.codigo_categoria_prod_insti', Input::get('category'));
		}

		if(Input::has('state')){
			$query->where('producto.codigo_estado', Input::get('state'));
		}
		
		return Datatables::of($query)
            ->filter(function($query) {

            })
        ->make(true);
	}
}
