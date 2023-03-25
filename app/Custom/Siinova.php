<?php

namespace App\Custom;

use App\Models\Core\ItemOpcionEncuesta;
use function foo\func;
use Illuminate\Support\Collection;

use App\Models\Core\Estado,
	App\Models\Core\RegistroFaseUsuario,
	App\Models\Core\ResultadoEvaluacionEmprendimiento,
	App\Models\Seguridad\Usuario;

use App, Auth, Datatables, DB, Input, Lang, Log, SendEmail, Storage, TuProyecto;

class Siinova
{
	public static $id_convocatory = 652; //Convocatoria Diagnóstico
    public static $id_evaluation = 30; //Evaluación Diagnóstico
	public static $id_institution = 62;//Institucion siinova
	public static $id_phase = 367; //Fase registro convocatoria diagnóstico

    //Fomento a la innovacion

    /**
     * Innovación conceptual y focalizada => 58
     * Fomento a la innovacion => 59
     * Condición de la innovacion => 60
     * Innovación colaborativa => 61
     * Categoria de innovacion de la empresa / organizacion => 62
     * @param $id_group
     */

	public static $id_group = [58, 59, 60, 61, 62];

    public static function getUserPhaseRecord($id_entity)
    {
        $institution = self::$id_institution;
        $evaluation = self::$id_evaluation;

        $query = RegistroFaseUsuario::query();
        $query->select(
            'registro_fase_usuario.codigo_usuario',
            'fecha_registro_fase_usuario',
            'codigo_usuario_encuesta',
            'hora_registro_fase_usuario',
            'registro_fase_usuario.codigo_fase',
            'fecha_registro_convocatoria',
            'hora_registro_convocatoria',
            'convocatoria.codigo_convocatoria',
            'codigo_orientacion_convocatoria',
            'numero_registro_convocatoria',
            'registro_convocatoria.codigo_estado as estado_postulacion',
            DB::raw("usuario.correo_electronico"),
            'founder.codigo_usuario as codigo_founder',
            'founder.nickname_usuario as nickname_founder',
            'founder.telefono_usuario as telefono_founder',
            'founder.movil_usuario as movil_founder',
            'founder.correo_electronico as correo_founder',
            'tipo_identificacion.nombre_tipo_identificacion as tipo_identificacion_founder',
            'founder.identificacion_usuario as identificacion_founder',
            DB::raw(
                "initcap(
                    CASE
                        WHEN founder.tipo_usuario = ".Usuario::typeUser('person')." THEN (trim(founder.nombre_usuario))
                        ELSE founder.nombre_usuario
                    END
                    ) as nombre_founder"
                ),
            DB::raw("initcap(trim(personafounder.primer_apellido_persona)) as primer_apellido_persona"),
            DB::raw("initcap(trim(personafounder.segundo_apellido_persona)) as segundo_apellido_persona"),
            'founder.fecha_nacimiento_usuario as fecha_nacimiento_founder',
            'personafounder.genero_persona as sexo',
            'nivel_educacion.nombre_nivel_educacion',
            'usuario.identificacion_usuario as identificacion_empresa',
            'usuario.nombre_usuario as nombre_empresa',
            'usuario.telefono_usuario as telefono_empresa',
            'usuario.movil_usuario as movil_empresa',
            'usuario.correo_electronico as correo_empresa',
            'usuario.biografia_usuario as idea_negocio',
            'entidad.codigo_clase_empre_insti',
            'cp.nombre_categoria_proyecto',
            'etapa_proyecto.nombre_etapa_proyecto as tipo_empresa',
            'clase_emprendimiento.nombre_clase_emprendimiento',
            'resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion',
            'asignacion_jurado.codigo_estado as estado_jurado',
            DB::raw("CONCAT(fecha_registro_fase_usuario, ' ', hora_registro_fase_usuario) as fecha_registro_fase_usuario"),
            DB::raw("initcap((CASE jurado.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN jurado.nombre_usuario ||
                    ' ' || COALESCE(persona_jurado.primer_apellido_persona, '') || ' ' || COALESCE(persona_jurado.segundo_apellido_persona, '')
                ELSE jurado.nombre_usuario END)) as nombre_jurado")
        );

        $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');

        // User Program
        $query->join('seguridad.usuario', 'registro_fase_usuario.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

        //
        $query->join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->join('core.dato_entidad', 'dato_entidad.codigo_usuario_institucion', '=', 'usuario_institucion.codigo_usuario_institucion');

        //macrosector-microsector
        $query->join('core.categoria_proyecto as cp', 'cp.codigo_categoria_proyecto', '=', 'dato_entidad.codigo_categoria_proyecto');

        //tipo empresa
        $query->join('core.etapa_proyecto', 'dato_entidad.codigo_etapa_proyecto', '=', 'etapa_proyecto.codigo_etapa_proyecto');

        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');

        $query->join('core.convocatoria_institucion', function($join) use($institution) {
        $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
            ->where('convocatoria_institucion.codigo_institucion', '=', $institution);
        });

        $query->join('core.registro_convocatoria', 'registro_fase_usuario.codigo_registro_convocatoria', '=', 'registro_convocatoria.codigo_registro_convocatoria');

        $query->join('core.entidad', 'usuario.codigo_usuario', '=', 'entidad.codigo_usuario');

        $query->leftJoin('core.asignacion_jurado', 'asignacion_jurado.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');
        $query->leftJoin('seguridad.usuario as jurado', 'jurado.codigo_usuario', '=', 'asignacion_jurado.codigo_usuario');
        $query->leftJoin('core.persona as persona_jurado', 'jurado.codigo_usuario', '=', 'persona_jurado.codigo_usuario');

        // Get Results Evaluation
        $query->join('core.resultado_evaluacion_emprendimiento', function ($join) use ($evaluation) {
            $join->on('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento')
            ->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
            ->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', $evaluation);
        });
        //Type entity: company/project
        $query->join('core.clase_emprendimiento_insti', 'clase_emprendimiento_insti.codigo_clase_empre_insti', '=', 'entidad.codigo_clase_empre_insti');
        $query->join('core.clase_emprendimiento', 'clase_emprendimiento.codigo_clase_emprendimiento', '=', 'clase_emprendimiento_insti.codigo_clase_emprendimiento');

        //founder
        $query->join('seguridad.usuario as founder', 'entidad.seg_codigo_usuario', '=', 'founder.codigo_usuario');
        $query->leftjoin('core.persona as personafounder', 'personafounder.codigo_usuario', '=', 'founder.codigo_usuario');

        //type identification
        $query->join('core.tipo_identificacion', 'founder.tipo_identificacion_usuario', '=', 'tipo_identificacion.codigo_tipo_identificacion');

        $query->join('core.nivel_educacion', 'nivel_educacion.codigo_nivel_educacion', '=', 'personafounder.codigo_nivel_educacion');

        $query->where('registro_fase_usuario.codigo_usuario', $id_entity);
        $query->where('convocatoria.codigo_convocatoria', self::$id_convocatory);
        $query->where('registro_fase_usuario.codigo_fase', '=', self::$id_phase);
        $query->where('registro_convocatoria.codigo_estado', Estado::getState('active'));
        $query->where('fase.codigo_evaluacion_emprendimiento', $evaluation);

        $data = $query->first();

        return self::getScoring($id_entity, $data);
    }

    private static function getScoring($id_entity, $data)
    {
        if ( !is_null($data) ) {

            $query = ResultadoEvaluacionEmprendimiento::query();
            $query->select('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion','opc_eval_pregunta.nombre_opc_eval_pregunta as respuesta', 'grup_opc_eval_pregunta.nombre_grup_opc_eval_pregunta',
                'opc_eval_pregunta.valor_opc_eval_pregunta as puntaje', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');
            $query->join('core.evaluacion_item_emprendimiento', 'evaluacion_item_emprendimiento.codigo_resultado_evaluacion', '=', 'resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion');
            $query->join('core.item_evaluacion_emprendimiento', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', '=', 'evaluacion_item_emprendimiento.codigo_item_evaluacion');
            $query->join('core.opc_eval_pregunta', 'opc_eval_pregunta.codigo_opc_eval_pregunta', '=', 'evaluacion_item_emprendimiento.valor_evaluacion_item');
            $query->join('core.grup_opc_eval_pregunta', 'grup_opc_eval_pregunta.codigo_grup_opc_eval_pregunta', '=', 'item_evaluacion_emprendimiento.codigo_grup_opc_eval_pregunta');
            $query->where('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion', $data->codigo_resultado_evaluacion);
            $query->whereIn('item_evaluacion_emprendimiento.codigo_grupo_item_eval', self::$id_group);
            $query->orderBy('item_evaluacion_emprendimiento.codigo_item_evaluacion','ASC');
            $answers = $query->get();

            return $answers;

        }
        else {
            return false;
        }
	}
}
