<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Auth, Input, App, Lang, Validator, URL, Log;

class AsignacionMarketplace extends Model
{
	/**
	* The database table used by the model.
	*
	* @var string
	*/
	protected $table = 'core.asignacion_marketplace';

    protected $primaryKey = 'codigo_asignacion_mp';

    public $timestamps = false;

	protected $fillable = ['codigo_registro_fase_usuario', 'codigo_usuario'];

	/**
	* Valid create assignment marketplace.
	* @param $data stdClass
	* @return Boolean
	*/
   	public function isValid($data)
    {
        $rules = [
			'codigo_registro_fase_usuario' => 'required',
			'codigo_usuario' => 'required'
		];

     	$validator = Validator::make($data, $rules);
        if ($validator->passes()) {
     		return true;
        }
        $this->errors = $validator->errors();
        return false;
    }

	public static function userExists($codigo_usuario)
	{
		$query = AsignacionMarketplace::query();
		$query->where('codigo_usuario', $codigo_usuario);
		return $query->first();
	}

	/**
	*
	*/
	public static function getAssignmentsMember()
	{
		$query = AsignacionMarketplace::query();

		$query->select('codigo_asignacion_mp', 'asignacion_marketplace.codigo_estado', 'codigo_registro_fase_usuario', 'fecha_asignacion_mp',
			DB::raw("(usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) as nombre_usuario"));

		$query->join('seguridad.usuario', 'asignacion_marketplace.codigo_usuario', '=', 'usuario.codigo_usuario')
				->join('core.persona','usuario.codigo_usuario','=','persona.codigo_usuario');

		return $query->get();
	}

	/**
    * Build Assignment.
	* @param App\Models\Core\AsignacionMarketplace $assignment
	* @param App\Models\Seguridad\Usuario $persona
	* @return $object stdClass
    */
    public static function buildAssignment($assignment, $person)
    {
        $object = new \stdClass();
        $object->nombre_usuario 				= $person->user_fullname;
		$object->codigo_asignacion_mp 			= $assignment->codigo_asignacion_mp;
		$object->codigo_registro_fase_usuario 	= $assignment->codigo_registro_fase_usuario;
		$object->fecha_asignacion_mp 			= $assignment->fecha_asignacion_mp;

        return $object;
    }
}
