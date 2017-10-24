<?php

namespace App\Models\Core;

use App\Models\Core\Estado;

use Illuminate\Database\Eloquent\Model;

class VersionFormulario extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.version_encuesta';

	protected $primaryKey = 'codigo_version_encuesta';

	public $timestamps = false;

	public static function getFormVersionsByForm($form)
	{
		$query = VersionFormulario::query();
		$query->select('codigo_version_encuesta', 'codigo_encuesta', 'codigo_estado', 'fecha_version_encuesta', 'comentario_version_encuesta');
		$query->where('codigo_encuesta', $form);
		$query->where('codigo_estado', Estado::getState('active'));
		return $query->get();
	}
}
