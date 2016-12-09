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


	public static function getCategories()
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

        $query->leftJoin('core.recom_producto_eval', 'categoria_producto_insti.codigo_categoria_producto', '=', 'recom_producto_eval.codigo_categoria_producto');

        // Get total posts
        $query->orderby('codigo_categoria_prod_insti','asc');
		return $query->get();
    
    }
}
