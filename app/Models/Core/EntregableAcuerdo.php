<?php

namespace App\Models\Core;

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

	public static function getDeliverableAttachment($agreement)
   	{
   		$query = EntregableAcuerdo::query();
		$query->select('descripcion_entregable', 'direccion_adjunto', 'privacidad_adjunto', 'nombre_adjunto', 'codigo_entregable_acuerdo');
		$query->leftjoin('core.adjunto', 'entregable_acuerdo.codigo_adjunto', '=', 'adjunto.codigo_adjunto');

        $query->where('entregable_acuerdo.codigo_acuerdo_compra', '=', $agreement);
        $query->where('entregable_acuerdo.codigo_estado', '=', Estado::getState('active'));
   		$query->orderby('codigo_entregable_acuerdo','asc');

   		return $query->get();
   	}
}
