<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

Use TuProyecto, DB;
use App\Models\Seguridad\Usuario, App\Models\Core\ItemEvaluacionCompra;

class AcuerdoCompra extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.acuerdo_compra';

   	protected $primaryKey = 'codigo_acuerdo_compra';

	public $timestamps = false;

	public static function getPurchaseAgreement($agreement)
   	{
   		$query = AcuerdoCompra::query();
		$query->select('acuerdo_compra.codigo_acuerdo_compra', 'acuerdo_compra.codigo_compra', 'alcance_acuerdo_compra', 'resultados_acuerdo_compra', 'nombre_producto', 'imagen_producto', 'fecha_compra', 'valor_total_compra', 'resumen_producto', 'seller.correo_electronico as correo_vendedor', 'buyer.correo_electronico as correo_comprador',
			DB::raw("(CASE buyer.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN buyer.nombre_usuario || ' ' || COALESCE(pbuyer.primer_apellido_persona, '') || ' ' || COALESCE(pbuyer.segundo_apellido_persona, '') ELSE buyer.nombre_usuario END) as nombre_comprador"), 'acuerdo_compra.codigo_estado',
			DB::raw("(CASE seller.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN seller.nombre_usuario || ' ' || COALESCE(pseller.primer_apellido_persona, '') || ' ' || COALESCE(pseller.segundo_apellido_persona, '') ELSE seller.nombre_usuario END) as nombre_vendedor"), 'acuerdo_compra.codigo_acuerdo_compra', 'fecha_acuerdo_aceptacion_compra', 'fecha_acuerdo_aprobacion_compra'
		);
		$query->join('core.compra', 'acuerdo_compra.codigo_compra', '=', 'compra.codigo_compra');
		$query->join('core.producto', 'compra.codigo_producto', '=', 'producto.codigo_producto');

		// Users buy and sell
		$query->join('seguridad.usuario as buyer', 'compra.codigo_usuario', '=', 'buyer.codigo_usuario');
		$query->leftJoin('core.persona as pbuyer', 'buyer.codigo_usuario', '=', 'pbuyer.codigo_usuario');

		$query->join('seguridad.usuario as seller', 'compra.seg_codigo_usuario', '=', 'seller.codigo_usuario');
		$query->leftJoin('core.persona as pseller', 'seller.codigo_usuario', '=', 'pseller.codigo_usuario');

		$query->where('acuerdo_compra.codigo_acuerdo_compra', '=', $agreement);

		$query->orderBy('acuerdo_compra.codigo_acuerdo_compra','desc');

		return $query->first();
   	}

    /**
	* Build Purchase Agreement.
	*/
   	public static function buildPurchaseAgreement($agreement)
   	{
		$object = new \stdClass();
		$object->codigo_acuerdo_compra = TuProyecto::encryptSrcParams([$agreement->codigo_acuerdo_compra]);
		$object->codigo_compra = TuProyecto::encryptSrcParams([$agreement->codigo_compra]);
		$object->alcance_acuerdo_compra = $agreement->alcance_acuerdo_compra;
		$object->resultados_acuerdo_compra = $agreement->resultados_acuerdo_compra;
		$object->codigo_estado = $agreement->codigo_estado;
		$object->nombre_producto = $agreement->nombre_producto;
		$object->imagen_producto = $agreement->imagen_producto;
		$object->nombre_comprador = $agreement->nombre_comprador;
		$object->nombre_vendedor = $agreement->nombre_vendedor;
		$object->fecha_compra = $agreement->fecha_compra;
		$object->fecha_acuerdo_aceptacion_compra = $agreement->fecha_acuerdo_aceptacion_compra;
		$object->fecha_acuerdo_aprobacion_compra = $agreement->fecha_acuerdo_aprobacion_compra;
		$object->valor_total_compra = number_format($agreement->valor_total_compra, 0,'.','.');
		$object->resumen_producto = $agreement->resumen_producto;
		// Get activitys agreement
		$object->actividad_acuerdo = $agreement->activityAgreement()->where('codigo_estado', '=', Estado::getState('active'))->get();
		// Get users agreement
		$object->asesor_acuerdo = $agreement->userAgreement()->where('codigo_estado', '=', Estado::getState('active'))->get();
		// Get deliverables agreement
		$object->entregable_acuerdo = EntregableAcuerdo::getDeliverableAttachment($agreement->codigo_acuerdo_compra);
		// Get request agreement
		$object->respuesta_eval_compra = ItemEvaluacionCompra::getItemEvalPurchaseList();
		// Get request users businessman
		$object->empresario_acuerdo = $agreement->userBusinessman()->where('codigo_estado', '=', Estado::getState('active'))->get();

		return $object;
   	}

   	public function activityAgreement()
    {
        return $this->hasMany('App\Models\Core\ActividadAcuerdo','codigo_acuerdo_compra','codigo_acuerdo_compra');
    }

    public function userAgreement()
    {
        return $this->hasMany('App\Models\Core\UsuarioAcuerdo','codigo_acuerdo_compra','codigo_acuerdo_compra');
    }

    public function deliverableAgreement()
    {
        return $this->hasMany('App\Models\Core\EntregableAcuerdo','codigo_acuerdo_compra','codigo_acuerdo_compra');
    }

	public function userBusinessman()
	{
		return $this->hasMany('App\Models\Core\UsuarioEmpresario','codigo_acuerdo_compra','codigo_acuerdo_compra');
	}
}
