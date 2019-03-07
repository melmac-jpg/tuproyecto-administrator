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
}
