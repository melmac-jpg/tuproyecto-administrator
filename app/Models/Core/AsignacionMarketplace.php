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
