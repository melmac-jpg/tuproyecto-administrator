<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class DetalleVoucher extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.detalle_voucher';

   	protected $primaryKey = 'codigo_detalle_voucher';

   	public $timestamps = false;
}
