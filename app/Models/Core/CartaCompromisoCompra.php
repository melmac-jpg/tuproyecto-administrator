<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Auth, Input, Validator;

use TuProyecto, Datatables;

use App\Models\Seguridad\Usuario;

class CartaCompromisoCompra extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.carta_compormiso_compra';

   	protected $primaryKey = 'codigo_carta_compormiso_compra';

	public $timestamps = false;


	public static function getRegisterCommitment($registro)
    {
        $query = RegistroFaseUsuario::query();
        $query->select('registro_fase_usuario.codigo_registro_fase_usuario','registro_fase_usuario.codigo_usuario','fase.codigo_evaluacion_emprendimiento',
            DB::raw("(CASE usuario.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE usuario.nombre_usuario END) as nombre_usuario"),'convocatoria.codigo_convocatoria','observaciones_registro_fase_usuario',
            'nombre_representante_legal', 'apellidos_representante_legal', 'identificacion_rep_legal', 'ciudad_expedicion_id_rep_legal', 'ciudad_empresa', 'nit_empresa', 'codigo_carta_compormiso_compra', 'carta_compormiso_compra.codigo_estado', 'identificacion_usuario', 'usuario.tipo_usuario'
        );
        $query->join('core.fase', 'fase.codigo_fase', '=', 'registro_fase_usuario.codigo_fase');
        // User Program
        $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        $query->join('core.convocatoria_institucion', function($join) {
            $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        $query->leftJoin('core.carta_compormiso_compra', 'registro_fase_usuario.codigo_registro_fase_usuario', '=', 'carta_compormiso_compra.codigo_registro_fase_usuario');

        $query-> where('registro_fase_usuario.codigo_registro_fase_usuario', $registro);
        $query-> where('convocatoria.codigo_estado', Estado::getState('active'));
        return  $query->first();
    }


	/**
    * Build Commitment Purchase.
    */
    public static function buildCommitmentPurchase($partcipant)
    {
        $object = new \stdClass();
        $object->codigo_usuario = TuProyecto::encryptSrcParams([$partcipant->codigo_usuario]);
        $object->codigo_registro_fase_usuario = TuProyecto::encryptSrcParams([$partcipant->codigo_registro_fase_usuario]);
        $object->nombre_usuario = $partcipant->nombre_usuario;
        $object->codigo_convocatoria = $partcipant->codigo_convocatoria;
        $object->nombre_representante_legal = $partcipant->nombre_representante_legal;
        $object->apellidos_representante_legal = $partcipant->apellidos_representante_legal;
        $object->identificacion_rep_legal = $partcipant->identificacion_rep_legal;
        $object->ciudad_expedicion_id_rep_legal = $partcipant->ciudad_expedicion_id_rep_legal;
        $object->ciudad_empresa = $partcipant->ciudad_empresa;
        $object->nit_empresa = $partcipant->nit_empresa;
        $object->codigo_carta_compormiso_compra = $partcipant->codigo_carta_compormiso_compra;
        $object->codigo_estado = $partcipant->codigo_estado;
        $object->identificacion_usuario = $partcipant->identificacion_usuario;
        $object->tipo_usuario = $partcipant->tipo_usuario;
        // $object->tipo_usuario = 1;

        return $object;
    }

}
