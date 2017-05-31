<?php

namespace App\Models\Core;

use DB;
use Datatables;
use Illuminate\Database\Eloquent\Model;

class Voucher extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.voucher';

   	protected $primaryKey = 'codigo_voucher';

   	public $timestamps = false;

   	public static function getVoucher($voucher) {
    	switch ($voucher) :
		    case 'innpulsa': return 'V20180213-1';
			default: return 'Not voucher identified';
		endswitch;
    }

	public static function getTotalAllocatedBudget() {
		$query = Voucher::query();
		$query->select(DB::raw("sum(valor_voucher) as valor_voucher"), DB::raw("sum(valor_voucher - saldo_voucher) as llave_acceso_entregada"));
		$query->where('codigo_institucion', '=', session('institution')->codigo_institucion);
		$query->where('codigo_estado', '=', Estado::getState('active'));
		return $query->first();
	}

	public static function getTotalAssignedInstitution() {
		return DB::table('core.registro_fase_usuario')->sum('valor_asignacion_rfu');
		// $query = RegistroFaseUsuario::query();
		// $query->select(DB::raw("sum(valor_voucher) as valor_voucher"), DB::raw("sum(valor_voucher - saldo_voucher) as llave_acceso_entregada"));
		// $query->where('codigo_institucion', '=', session('institution')->codigo_institucion);
		// $query->where('codigo_estado', '=', Estado::getState('active'));
		// return $query->first();
	}

    public static function getTotalAllocatedBudgetPurchase($totalVoucher, $totalPurchase){
		$total = new  \stdClass();
		$total->valor_voucher = $totalVoucher->valor_voucher;
		$total->llave_acceso_entregada = $totalVoucher->llave_acceso_entregada;
		$total->valor_total_compra = $totalPurchase;
		return $total;
    }

}
