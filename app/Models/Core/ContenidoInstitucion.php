<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

class ContenidoInstitucion extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.contenido_institucion';

	protected $primaryKey = 'codigo_institucion';

	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['codigo_institucion', 'codigo_estado', 'codigo_contenido', 'landing_contenido', 'codigo_tipo_cont_institucion'];

	public static function getInstitutionContent($codigo_contenido){
		$query = ContenidoInstitucion::query();
		$query->where('codigo_contenido', '=', $codigo_contenido);
		return $query->first();
	}
}
