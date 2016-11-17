<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Auth, Input, Validator;

use App\Models;

use TuProyecto;
use App\Models\Seguridad\Usuario;

class RegistroFaseUsuario extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.registro_fase_usuario';

	public $timestamps = false;

    public $incrementing = false;


    public function isValid($data)
    {
        $rules = [
            'entity' => 'required'
        ];

        $validator = Validator::make($data, $rules);
        if ($validator->passes()) {
            return true;
        }
        $this->errors = $validator->errors();
        return false;
    }

	public static function getParticipants(Convocatoria $program)
    {
        $participants = [];
        $query = Fase::query();

        $query->select('fecha_registro_fase_usuario', 'hora_registro_fase_usuario', 'encuesta.codigo_encuesta','encuesta.url_encuesta','registro.codigo_fase','registro.visualizacion_usuario', 'registro.codigo_usuario', 'convocatoria.codigo_convocatoria','codigo_orientacion_convocatoria', 'entity.nickname_usuario',
            DB::raw("(CASE convocatoria.codigo_orientacion_convocatoria WHEN ".OrientacionConvocatoria::getOrientation('user')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE entity.nombre_usuario END) as nombre_entidad"),

            // Person data
            DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),
            DB::raw("person.correo_electronico as correo_electronico") );

       	$query->join('core.registro_fase_usuario as registro', 'fase.codigo_fase', '=', 'registro.codigo_fase');
        // User Program
        $query->join('seguridad.usuario as entity', 'registro.codigo_usuario', '=', 'entity.codigo_usuario');

        if($program->codigo_orientacion_convocatoria == OrientacionConvocatoria::getOrientation('entity')){
            $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
            $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
        }else{
            $query->join('seguridad.usuario as person', 'registro.codigo_usuario', '=', 'person.codigo_usuario');
        }

        $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');

        $query->leftJoin('core.encuesta', 'convocatoria.codigo_encuesta', '=', 'encuesta.codigo_encuesta');

        $query->join('core.convocatoria_institucion', function($join) {
            $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                ->where('convocatoria_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        if(Input::has('email')){
            $email = Input::get('email');
            $query->whereRaw("trim(lower(person.correo_electronico)) = trim(lower('$email'))");
        }

        if(Input::has('fecha_inicio')){
            $query->whereBetween('fecha_registro_fase_usuario',[Input::get('fecha_inicio'), Input::get('fecha_fin')]);
        }

        if(Input::has('visualizacion')){
            $query->where('registro.visualizacion_usuario', '=', Input::get('visualizacion'));
        }

        $query-> where('convocatoria.codigo_convocatoria', $program->codigo_convocatoria);
        $query-> where('registro.codigo_estado', Estado::getState('active'));
        $query-> where('convocatoria.codigo_estado', Estado::getState('active'));

        // Get total posts
        $total_entries = $query->count();

        // Get posts
        $query->orderBy('registro.fecha_registro_fase_usuario','desc');
        $query->orderBy('registro.hora_registro_fase_usuario','desc');
        $data = $query->skip(Input::get('offset'))->take(Input::get('limit'))->get();

        if(count($data) > 0) {
            foreach ($data as $participant) {
                $participants[] = RegistroFaseUsuario::buildParticipant($participant);
            }
        }

        $response = new \stdClass();
        $response->total_entries = $total_entries;
        $response->items = $participants;
        return $response;
    }

    /**
    * Build ParticipantProgram.
    */
    public static function buildParticipant($partcipant)
    {
        $object = new \stdClass();
        $object->codigo_usuario = TuProyecto::encryptSrcParams([$partcipant->codigo_usuario]);
        $object->codigo_convocatoria = $partcipant->codigo_convocatoria;
        $object->nickname_usuario = $partcipant->nickname_usuario;
        $object->codigo_encuesta = $partcipant->codigo_encuesta;
        $object->nombre_usuario = $partcipant->nombre_usuario;
        $object->correo_electronico = $partcipant->correo_electronico;
        $object->nombre_entidad = $partcipant->nombre_entidad;
        $object->codigo_orientacion_convocatoria = $partcipant->codigo_orientacion_convocatoria;
        $object->visualizacion_usuario = $partcipant->visualizacion_usuario;
        $object->url_encuesta = $partcipant->url_encuesta;
        $object->fecha_registro = $partcipant->fecha_registro_fase_usuario;
        $object->hora_registro_fase_usuario = $partcipant->hora_registro_fase_usuario;
        $object->codigo_fase = TuProyecto::encryptSrcParams([$partcipant->codigo_fase]);

        $object->owner =  Auth::check() && Auth::user()->codigo_usuario == $partcipant->codigo_usuario ? true : false;

        return $object;
    }
}
