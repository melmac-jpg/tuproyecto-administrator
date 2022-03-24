<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class RecordatorioEvento extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.recordatorios_eventos';

   	//protected $primaryKey = 'id';

   //	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = [
		//'id',
		'codigo_evento',
		'enviar',
		'enviado'
	];

}
