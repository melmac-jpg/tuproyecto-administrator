<?php

namespace App\Models\Core;

use Validator;
use Illuminate\Database\Eloquent\Model;

class EntregableAcuerdo extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.entregable_acuerdo';

	protected $primaryKey = 'codigo_entregable_acuerdo';

	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['descripcion_entregable'];

	/**
	* Valid create agreement.
	*/
	public function isValid($data)
	{
		$rules = [
			'descripcion_entregable' => 'required',
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	public static function getDeliverableAttachment($agreement)
   	{
   		$query = EntregableAcuerdo::query();
      $query->select('codigo_acuerdo_compra', 'descripcion_entregable', 'direccion_adjunto', 'privacidad_adjunto', 'nombre_adjunto', 'codigo_entregable_acuerdo');
      $query->leftjoin('core.adjunto', 'entregable_acuerdo.codigo_adjunto', '=', 'adjunto.codigo_adjunto');

      $query->where('entregable_acuerdo.codigo_acuerdo_compra', '=', $agreement);
      $query->where('entregable_acuerdo.codigo_estado', '=', Estado::getState('active'));
   		$query->orderby('codigo_entregable_acuerdo','asc');

   		return $query->get();
   	}

   	public static function getDeliverableFinal($agreement) {
      $query = Adjunto::query();
      $query->select('adjunto.codigo_adjunto', 'adjunto.direccion_adjunto', 'adjunto.nombre_adjunto');
      $query->join('core.acuerdo_compra', 'acuerdo_compra.codigo_adjunto', '=', 'adjunto.codigo_adjunto');
      $query->where('acuerdo_compra.codigo_acuerdo_compra', '=', $agreement);
      return $query->get();
    }

  public static function getDeliverableBill($agreement) {
    $query = Adjunto::query();
    $query->select('adjunto.codigo_adjunto', 'adjunto.direccion_adjunto', 'adjunto.nombre_adjunto');
    $query->join('core.acuerdo_compra', 'acuerdo_compra.cor_codigo_adjunto', '=', 'adjunto.codigo_adjunto');
    $query->where('acuerdo_compra.codigo_acuerdo_compra', '=', $agreement);
    return $query->get();
  }

  public static function getCertificateComercio($agreement) {
    $query = Adjunto::query();
    $query->select('adjunto.codigo_adjunto', 'adjunto.direccion_adjunto', 'adjunto.nombre_adjunto');
    $query->join('core.acuerdo_compra', 'acuerdo_compra.camara_comercio_asesor', '=', 'adjunto.codigo_adjunto');
    $query->where('acuerdo_compra.codigo_acuerdo_compra', '=', $agreement);
    return $query->get();
  }
}
