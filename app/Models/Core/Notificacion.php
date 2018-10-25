<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Validator;

use App\Models\Core\Estado;

class Notificacion extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.notificacion';

	protected $primaryKey = 'codigo_notificacion';

	public $timestamps = false;

	/**
	 * Type
	 *
	 * @var array
	 */
	public static $type = [1 => 'Módulo', 2  => 'Texto'];
	
	/**
	 * Addressee
	 *
	 * @var array
	 */
	public static $addressee = [1 => 'Dirigido a', 2  => 'Global'];

	protected $fillable = ['codigo_modulo', 'texto_notificacion', 'tipo_notificacion', 'codigo_recurso_modulo', 'destinatarios_notificacion'];

	public function isValid($data)
	{
		$rules = [
			'texto_notificacion' => 'required|max:180',
			'destinatarios_notificacion' => 'required|'
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

	/**
	 * Get type notification
	 */
	public static function getTypeNotification($type)
	{
		switch ($type) {
			case 'module': return 1;
		    case 'text': return 2;
			default: return 'Not type notification identified';
		}
	}

	/**
	 * Get addressee notification
	 */
	public static function getAddresseeNotification($addressee)
	{
		switch ($addressee) {
			case 'addressee_to': return 1;
		    case 'global': return 2;
			default: return 'Not addressee notification identified';
		}
	}

	public static function notifications(array $filters = [])
	{
		$query = Notificacion::query();
		$query->select('codigo_notificacion', 'titulo_notificacion', 'texto_notificacion', 'fecha_notificacion', 'codigo_estado');

		if(isset($filters['tipo_notificacion']) && !empty($filters['tipo_notificacion'])){
			$query->where('tipo_notificacion', $filters['tipo_notificacion']);
		}

		if(isset($filters['fecha_notificacion']) && !empty($filters['fecha_notificacion'])){
			list($dateNotiIni, $dateNotiFin) = explode(' - ', $filters['fecha_notificacion']);
			
			$query->whereBetween(DB::raw("(fecha_notificacion)::timestamp"), [$dateNotiIni, $dateNotiFin]);
		}

		$query->where('codigo_institucion', session('institution')->codigo_institucion);
		$query->where('codigo_estado', Estado::getState('active'));
		$query->orderBy('codigo_notificacion', 'desc');
		return $query;
	}

	/**
	 * User notification
	 */
	public function usersNotification()
	{
		return $this->hasMany('App\Models\Core\DetalleNotificacionUsuario', 'codigo_notificacion', 'codigo_notificacion');
	}

	/**
	 * Channel notification
	 */
	public function channelsNotification()
	{
		return $this->hasMany('App\Models\Core\DetalleNotificacionCanal', 'codigo_notificacion', 'codigo_notificacion');
	}
}
