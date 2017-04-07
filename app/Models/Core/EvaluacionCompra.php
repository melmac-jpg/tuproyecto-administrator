<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use Validator;
use App\Models\Core\Compra, App\Models\Core\RespuestaEvalCompra;

class EvaluacionCompra extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.evaluacion_compra';

	protected $primaryKey = 'codigo_evaluacion_compra';

	public $timestamps = false;

	protected $fillable = ['cometario_evaluacion_compra'];

	public static function getType($type) {
		switch ($type):
		    case 'internal': return 4;
			default: return 'Not type identified';
		endswitch;
	}

	/**
	* Valid create purchase.
	*/
	public function isValid($data)
	{
		$rules = [
			'cometario_evaluacion_compra' => 'required',
			'codigo_compra' => 'required'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getEvalPurchase($purchase)
	{
		$query = self::query();
		$query->where('tipo_evaluacion_compra', '=', Compra::getTypeUser('admin'));
		$query->where('evaluacion_compra.codigo_compra', '=', $purchase);
		return $query->first();
	}

	/**
	 * Build Attached User.
	 */
	public static function buildEval($evaluation)
	{
		$object = new \stdClass();

		if($evaluation instanceof EvaluacionCompra) {
			$object->cometario_evaluacion_compra = $evaluation->cometario_evaluacion_compra;
			$object->answers = $evaluation->answer()->get();
		}

		$object->itemsevaluacion = ItemEvaluacionCompra::getItemEval(Compra::getTypeUser('purchaser'));
		return $object;
	}

	public static function getEvalPurchaseItem($purchase, $type)
	{
		$object = new \stdClass();

		$query = self::query();
		$query->where('codigo_compra', '=', $purchase);

		if($type == Compra::getTypeUser('seller')) {
			$query->where('tipo_evaluacion_compra', '=', Compra::getTypeUser('seller'));
		}

		if($type == Compra::getTypeUser('purchaser')) {
			$query->where('tipo_evaluacion_compra', '=', Compra::getTypeUser('purchaser'));
		}

		$evaluacionCompra = $query->first();

		if($evaluacionCompra instanceof EvaluacionCompra){
			// Items
			$query = $evaluacionCompra->answer();
			$query->join('core.item_evaluacion_compra', 'respuesta_eval_compra.codigo_item_evaluacion_compra', '=', 'item_evaluacion_compra.codigo_item_evaluacion_compra');

			$object->evaluacioncompra = $evaluacionCompra;
			$object->respuestaevalcompra = $query->get();

			return $object;
		}
	}

	public function answer()
	{
		return $this->hasMany('App\Models\Core\RespuestaEvalCompra', 'codigo_evaluacion_compra', 'codigo_evaluacion_compra');
	}
}
