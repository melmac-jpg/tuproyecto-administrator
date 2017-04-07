<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

Use TuProyecto;

Use DB, Input, Cache;

use App\Models\Seguridad\Usuario;

class ItemEvaluacionCompra extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.item_evaluacion_compra';

	protected $primaryKey = 'codigo_item_evaluacion_compra';

	public $timestamps = false;

	/**
    * getItemEvalPurchaseList List.
    */
    public static function getItemEvalPurchaseList()
    {
		if (Cache::has('_itemevalpurchase_list')) {
          return Cache::get('_itemevalpurchase_list');
        }

        return Cache::rememberForever('_itemevalpurchase_list', function() {
            $query = ItemEvaluacionCompra::query();
            $query->where('codigo_estado', '=', Estado::getState('active'));
            $query->orderby('nombre_item_evaluacion_compra', 'asc');
            return $query->get();
        });
    }

	public static function getItemEval($type)
	{
		return self::getItemEvalPurchaseList()->where('tipo_item_evaluacion_compra', $type);
	}
}
