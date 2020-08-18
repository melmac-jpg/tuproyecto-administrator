<?php

namespace App\Console\Commands\Innpulsa;

use App\Models\Core\CategoriaProducto;
use App\Models\Core\PreguntaEncuesta, App\Models\Core\RespuestaEncuesta;
use App\Models\Core\TipoCampoPregunta;
use Illuminate\Console\Command;
use App\Models\Seguridad\Usuario, App\Models\Param\Institucion, App\Models\Core\RegistroConvocatoria, App\Models\Core\Estado;
use DB, Log, Excel, Storage, SendEmail, DateTime;

class ReportMonitoreoAldea20 extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'innpulsa:monitoreo20 {user}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Reporte seguimiento unico Aldea20 iNNpulsa';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
        try {
        // Valid user
        $user = Usuario::find($this->argument('user'));
        if(!$user instanceof Usuario) {
            throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
        }
        \Log::info("empezo consulta \n");
        $query = RegistroConvocatoria::query();
        $query->select('registro_convocatoria.numero_registro_convocatoria', 'rfu_reto2.codigo_registro_fase_usuario as crfu_reto2', 'rfu_reto2.valor_asignacion_rfu as llaves_de_acceso', 'fecha_registro_convocatoria', 'hora_registro_convocatoria', 'ue.nombre_usuario as nombre_proyecto', 'uo.nombre_usuario', 'persona.genero_persona', 'ue.identificacion_usuario', 'uo.correo_electronico', 'persona.primer_apellido_persona', 'persona.segundo_apellido_persona', 'categoria_proyecto.nombre_categoria_proyecto', 'ce.nombre_categoria_proyecto as nombre_categoria_proyecto_evaluador', 'usuario_encuesta.puntaje_total_encuesta', 'resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi', 'resultado_evaluacion_emprendimiento.comentario_resultado_evaluacion', 'resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion', 'asignacion_jurado.fecha_asignacion_jurado', 'rfu_reto1.rango_inferior_eval_fase as rango_reto1', 'rfu_reto12.rango_inferior_eval_fase as rango_inferior_reto12', 'rfu_reto12.rango_superior_eval_fase as rango_superior_reto12',
            DB::raw("(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN rfu_reto12.notificacion_cambio_registro_fase ELSE rfu_reto1.notificacion_cambio_registro_fase END) as notificacion_cambio_registro_fase"), 'rfu_reto2.notificacion_cambio_registro_fase as notificacion_cambio_registro_fase2', 'rfu_reto2.observaciones_registro_fase_usuario', 'nombre_clase_emprendimiento', 'carta_compormiso_compra.apellidos_representante_legal', 'cue.region_ciudad', 'carta_compormiso_compra.fecha_aceptacion_carta_compormiso_compra', 'estado.nombre_estado', 'rfu_reto2.codigo_registro_fase_usuario as register_phase_2', 'sector_interes.nombre_sector_interes', 'sector_interes.codigo_sector_interes', 'sector_economico.nombre_sector_economico', 'registro_convocatoria.codigo_usuario_encuesta',
            DB::raw("trim(initcap(ciudad.distrito_ciudad)) as departamento_usuario"),
            DB::raw("trim(initcap(ciudad.nombre_ciudad)) as ciudad_usuario"),
            DB::raw("trim(initcap(cue.nombre_ciudad)) as ciudad_usuario_entidad"),
            DB::raw("trim(initcap(cue.distrito_ciudad)) as departamento_usuario_entidad"),
            DB::raw("(uev.nombre_usuario || ' ' || COALESCE(puev.primer_apellido_persona, '') || ' ' || COALESCE(puev.segundo_apellido_persona, '')) as nombre_evaluador"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 4263 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as empresa_constituida"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 4313 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as tipo_identificacion_rep_legal"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 4268 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as tipo_documento"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1245 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as empresa_cuenta_con"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1246 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as producto_compite_gana"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1250 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as perfil_equipo_emprendedor"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1254 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as estado_desarrollo_producto"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 4263 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as empresa_constituida"),
            DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 4282 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as personeria_juridica"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4269 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as numero_documento"),
            DB::raw("(SELECT nivel_educacion.nombre_nivel_educacion FROM core.respuesta_encuesta as pgencu LEFT JOIN core.nivel_educacion ON nivel_educacion.codigo_nivel_educacion = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 1224 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta ) as nivel_estudio_usuario"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4272 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as telefono_usuario"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4283 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as menos_anos"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4372 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as equipo_emprendedor"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4336 and pgencu.cor_codigo_opcion_encuesta = 7146 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as total_ano_actual"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4336 and pgencu.cor_codigo_opcion_encuesta = 7147 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as total_ano_anterior"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4342 and pgencu.cor_codigo_opcion_encuesta = 7174 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as mas_de_100"),
            DB::raw("(SELECT item_opcion_encuesta.nombre_item_opcion_encuesta FROM core.respuesta_encuesta as pgencu INNER JOIN core.item_opcion_encuesta ON item_opcion_encuesta.codigo_item_opcion_encuesta::varchar(255) = pgencu.texto_respuesta_encuesta::varchar(255) WHERE pgencu.codigo_pregunta_encuesta = 4373 and pgencu.cor_codigo_opcion_encuesta = 7269 AND pgencu.codigo_opcion_encuesta = 7262 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as dedicacion"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4317 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as telefono_rep_legal"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4324 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as direccion_rep_legal"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4318 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as celular_rep_legal"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4319 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as correo_rep_legal"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4311 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as nombre_representante_legal"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4314 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as identificacion_rep_legal"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4273 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as movil_usuario"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1244 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as cantidad_empleados"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1255 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as describe_producto"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1260 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ventas_actuales_producto"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1286 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as como_genera_ingreso_empresa"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 4279 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as direccion_usuario"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1929 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as codigo_postal_usuario"),
            DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1965 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ventas_actuales_negocio"),
            DB::raw("(SELECT nombre_ciudad FROM core.respuesta_encuesta as pgencu JOIN core.ciudad ON codigo_ciudad = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 4270 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as lugar_expedicion_documento"),
            DB::raw("(SELECT ciudpreg.nombre_ciudad FROM core.respuesta_encuesta as ciudpregenc JOIN core.ciudad as ciudpreg ON ciudpreg.codigo_ciudad = ciudpregenc.texto_respuesta_encuesta::integer WHERE ciudpregenc.codigo_pregunta_encuesta = 4287 and ciudpregenc.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ciudad_pregunta"),
            DB::raw("(SELECT ciudpreg.nombre_ciudad FROM core.respuesta_encuesta as ciudpregenc JOIN core.ciudad as ciudpreg ON ciudpreg.codigo_ciudad = ciudpregenc.texto_respuesta_encuesta::integer WHERE ciudpregenc.codigo_pregunta_encuesta = 4315 and ciudpregenc.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ciudad_expedicion_epresentante"),
            DB::raw("(SELECT ciudpreg.nombre_ciudad FROM core.respuesta_encuesta as ciudpregenc JOIN core.ciudad as ciudpreg ON ciudpreg.codigo_ciudad = ciudpregenc.texto_respuesta_encuesta::integer WHERE ciudpregenc.codigo_pregunta_encuesta = 4322 and ciudpregenc.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ciudad_residencia_rep"),
            DB::raw("(SELECT ciuddistripre.distrito_ciudad FROM core.respuesta_encuesta as distrpregenc JOIN core.ciudad as ciuddistripre ON ciuddistripre.codigo_ciudad = distrpregenc.texto_respuesta_encuesta::integer WHERE distrpregenc.codigo_pregunta_encuesta = 4322 and distrpregenc.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as distrito_residencia_rep"),
            DB::raw("(SELECT ciuddistripre.distrito_ciudad FROM core.respuesta_encuesta as distrpregenc JOIN core.ciudad as ciuddistripre ON ciuddistripre.codigo_ciudad = distrpregenc.texto_respuesta_encuesta::integer WHERE distrpregenc.codigo_pregunta_encuesta = 4287 and distrpregenc.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as distrito_pregunta"),
            DB::raw("(SELECT ciudregpregenc.region_ciudad FROM core.respuesta_encuesta as regpregenc JOIN core.ciudad as ciudregpregenc ON ciudregpregenc.codigo_ciudad = regpregenc.texto_respuesta_encuesta::integer WHERE regpregenc.codigo_pregunta_encuesta = 4287 and regpregenc.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as region_pregunta"),
            DB::raw("(SELECT codigo_sector_interes FROM core.respuesta_encuesta as pgencu JOIN core.sector_interes ON codigo_sector_interes = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 4296 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as codigo_ciiu"),
            DB::raw("(SELECT nombre_sector_interes FROM core.respuesta_encuesta as pgencu JOIN core.sector_interes ON codigo_sector_interes = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 4296 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ciiu"),
            DB::raw("(SELECT nombre_sector_economico FROM core.respuesta_encuesta as pgencu JOIN core.sector_interes ON codigo_sector_interes = pgencu.texto_respuesta_encuesta::integer JOIN core.sector_economico ON sector_interes.codigo_sector_economico = sector_economico.codigo_sector_economico WHERE pgencu.codigo_pregunta_encuesta = 1234 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as actividad_economica"),
            DB::raw("
                            ( CASE WHEN usuario_encuesta.puntaje_total_encuesta > 55 THEN
                        CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN
                            CASE
                                WHEN resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi >= 55 AND resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi <= 59.99  THEN
                                'No pasa'
                                WHEN resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi >= 60 AND resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi <= 85  THEN
                                'Pasa'
                                WHEN  resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi > 85  THEN
                                'No pasa'
                                WHEN resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi < 55  THEN
                                'No pasa'
                            ELSE ''
                            END
                        END
                    ELSE 'No absoluto'
                            END) as result_reto12"),
            // Reto 2
            DB::raw("
                    (CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL
                        THEN
                            ( SELECT resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi::VARCHAR(255)
                                FROM core.resultado_evaluacion_emprendimiento
                                INNER JOIN core.asignacion_jurado ON asignacion_jurado.codigo_asignacion_jurado = resultado_evaluacion_emprendimiento.codigo_asignacion_jurado
                                WHERE rfu_reto12.codigo_registro_fase_usuario = asignacion_jurado.codigo_registro_fase_usuario
                                AND asignacion_jurado.codigo_estado != 13
                            )
                        ELSE ''
                    END )
                    AS total_momento2"),
            DB::raw("
                    (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                        THEN
                            ( SELECT asigjug1_reto2.lugar_evaluacion_jurado
                                FROM core.asignacion_jurado as asigjug1_reto2
                                WHERE rfu_reto2.codigo_registro_fase_usuario = asigjug1_reto2.codigo_registro_fase_usuario
                                AND asigjug1_reto2.codigo_estado != 13
                                ORDER BY asigjug1_reto2.codigo_asignacion_jurado ASC
                                LIMIT 1
                            )
                        ELSE ''
                    END )
                    AS lugar_conversatorio"),
            DB::raw("
                    (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                        THEN
                            ( SELECT asigjug1_reto2.fecha_evaluacion_jurado
                                FROM core.asignacion_jurado as asigjug1_reto2
                                WHERE rfu_reto2.codigo_registro_fase_usuario = asigjug1_reto2.codigo_registro_fase_usuario
                                AND asigjug1_reto2.codigo_estado != 13
                                ORDER BY asigjug1_reto2.codigo_asignacion_jurado ASC
                                LIMIT 1
                            )
                        ELSE null
                    END )
                    AS fecha_conversatorio"),
            DB::raw("
                    (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                        THEN
                            ( SELECT (ujug1_reto2.nombre_usuario || ' ' || COALESCE(pjug1_reto2.primer_apellido_persona, '') || ' ' || COALESCE(pjug1_reto2.segundo_apellido_persona, '')) FROM core.asignacion_jurado as asigjug1_reto2
                                JOIN seguridad.usuario as ujug1_reto2 ON ujug1_reto2.codigo_usuario = asigjug1_reto2.codigo_usuario
                                JOIN core.persona as pjug1_reto2 ON ujug1_reto2.codigo_usuario = pjug1_reto2.codigo_usuario
                                WHERE rfu_reto2.codigo_registro_fase_usuario = asigjug1_reto2.codigo_registro_fase_usuario
                                AND asigjug1_reto2.codigo_estado != 13
                                AND asigjug1_reto2.codigo_especialidad = 24
                                LIMIT 1
                            )
                        ELSE ''
                    END )
                    AS expert_investor"),
            DB::raw("
                    (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                        THEN
                            ( SELECT (ujug1_reto2.nombre_usuario || ' ' || COALESCE(pjug1_reto2.primer_apellido_persona, '') || ' ' || COALESCE(pjug1_reto2.segundo_apellido_persona, '')) FROM core.asignacion_jurado as asigjug1_reto2
                                JOIN seguridad.usuario as ujug1_reto2 ON ujug1_reto2.codigo_usuario = asigjug1_reto2.codigo_usuario
                                JOIN core.persona as pjug1_reto2 ON ujug1_reto2.codigo_usuario = pjug1_reto2.codigo_usuario
                                WHERE rfu_reto2.codigo_registro_fase_usuario = asigjug1_reto2.codigo_registro_fase_usuario
                                AND asigjug1_reto2.codigo_estado != 13
                                AND asigjug1_reto2.codigo_especialidad = 23
                                LIMIT 1
                            )
                        ELSE ''
                    END )
                    AS expert_business"),
            DB::raw("
                    (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                        THEN
                            ( SELECT (ujug1_reto2.nombre_usuario || ' ' || COALESCE(pjug1_reto2.primer_apellido_persona, '') || ' ' || COALESCE(pjug1_reto2.segundo_apellido_persona, '')) FROM core.asignacion_jurado as asigjug1_reto2
                                JOIN seguridad.usuario as ujug1_reto2 ON ujug1_reto2.codigo_usuario = asigjug1_reto2.codigo_usuario
                                JOIN core.persona as pjug1_reto2 ON ujug1_reto2.codigo_usuario = pjug1_reto2.codigo_usuario
                                WHERE rfu_reto2.codigo_registro_fase_usuario = asigjug1_reto2.codigo_registro_fase_usuario
                                AND asigjug1_reto2.codigo_estado != 13
                                AND asigjug1_reto2.codigo_especialidad = 22
                                LIMIT 1
                            )
                        ELSE ''
                    END )
                    AS sector_expert"),
            DB::raw("
                        (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT round( ( ( sum(valor_opc_eval_pregunta) / 3) / 40) * 100) FROM core.resultado_evaluacion_emprendimiento as revem_reto2
                                JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_resultado_evaluacion = revem_reto2.codigo_resultado_evaluacion
                                JOIN core.item_evaluacion_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                                JOIN core.opc_eval_pregunta ON opc_eval_pregunta.codigo_opc_eval_pregunta = evaluacion_item_emprendimiento.valor_evaluacion_item
                                JOIN core.asignacion_jurado ON asignacion_jurado.codigo_asignacion_jurado = revem_reto2.codigo_asignacion_jurado
                                WHERE asignacion_jurado.codigo_registro_fase_usuario = rfu_reto2.codigo_registro_fase_usuario
                                AND revem_reto2.codigo_evaluacion_emprendimiento = 10
                                AND item_evaluacion_emprendimiento.codigo_grupo_item_eval = 5
                            )
                        ELSE null
                    END )
                    AS enterprising_team"),
            DB::raw("
                        (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT round( ( ( sum(valor_opc_eval_pregunta) / 3) / 25) * 100) FROM core.resultado_evaluacion_emprendimiento as revem_reto2
                                JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_resultado_evaluacion = revem_reto2.codigo_resultado_evaluacion
                                JOIN core.item_evaluacion_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                                JOIN core.opc_eval_pregunta ON opc_eval_pregunta.codigo_opc_eval_pregunta = evaluacion_item_emprendimiento.valor_evaluacion_item
                                JOIN core.asignacion_jurado ON asignacion_jurado.codigo_asignacion_jurado = revem_reto2.codigo_asignacion_jurado
                                WHERE asignacion_jurado.codigo_registro_fase_usuario = rfu_reto2.codigo_registro_fase_usuario
                                AND revem_reto2.codigo_evaluacion_emprendimiento = 10
                                AND item_evaluacion_emprendimiento.codigo_grupo_item_eval = 6
                            )
                        ELSE null
                    END )
                    AS market"),
            DB::raw("
                        (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT round( ( ( sum(valor_opc_eval_pregunta) / 3) / 25) * 100) FROM core.resultado_evaluacion_emprendimiento as revem_reto2
                                JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_resultado_evaluacion = revem_reto2.codigo_resultado_evaluacion
                                JOIN core.item_evaluacion_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                                JOIN core.opc_eval_pregunta ON opc_eval_pregunta.codigo_opc_eval_pregunta = evaluacion_item_emprendimiento.valor_evaluacion_item
                                JOIN core.asignacion_jurado ON asignacion_jurado.codigo_asignacion_jurado = revem_reto2.codigo_asignacion_jurado
                                WHERE asignacion_jurado.codigo_registro_fase_usuario = rfu_reto2.codigo_registro_fase_usuario
                                AND revem_reto2.codigo_evaluacion_emprendimiento = 10
                                AND item_evaluacion_emprendimiento.codigo_grupo_item_eval = 7
                            )
                        ELSE null
                    END )
                    AS product"),
            DB::raw("
                        (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT round( ( ( sum(valor_opc_eval_pregunta) / 3) / 10) * 100) FROM core.resultado_evaluacion_emprendimiento as revem_reto2
                                JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_resultado_evaluacion = revem_reto2.codigo_resultado_evaluacion
                                JOIN core.item_evaluacion_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                                JOIN core.opc_eval_pregunta ON opc_eval_pregunta.codigo_opc_eval_pregunta = evaluacion_item_emprendimiento.valor_evaluacion_item
                                JOIN core.asignacion_jurado ON asignacion_jurado.codigo_asignacion_jurado = revem_reto2.codigo_asignacion_jurado
                                WHERE asignacion_jurado.codigo_registro_fase_usuario = rfu_reto2.codigo_registro_fase_usuario
                                AND revem_reto2.codigo_evaluacion_emprendimiento = 10
                                AND item_evaluacion_emprendimiento.codigo_grupo_item_eval = 8
                            )
                        ELSE null
                    END )
                    AS productive_chains"),
    //        DB::raw("
    //                    (CASE WHEN rfu_reto2.codigo_registro_fase_usuario IS NOT NULL
    //                        THEN
    //                        (
    //                            SELECT STRING_AGG(cat_padre_producto.nombre_cat_padre_producto::text, ',') FROM core.categoria_producto
    //                            JOIN core.categoria_producto_insti ON categoria_producto.codigo_categoria_producto = categoria_producto_insti.codigo_categoria_producto
    //                            JOIN core.recom_producto_eval ON recom_producto_eval.codigo_categoria_producto = categoria_producto_insti.codigo_categoria_producto
    //                            JOIN core.cat_padre_producto ON cat_padre_producto.codigo_cat_padre_producto = categoria_producto_insti.codigo_cat_padre_producto
    //                            WHERE rfu_reto2.codigo_registro_fase_usuario = recom_producto_eval.codigo_registro_fase_usuario AND categoria_producto_insti.codigo_institucion = 51 AND categoria_producto_insti.codigo_estado = 8
    //
    //                        )
    //                    ELSE null
    //                END )
    //                AS categorias_marketplace"),
            DB::raw("
                        (CASE WHEN rfu_reto3.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT COALESCE(COUNT(acuerdo_compra.codigo_acuerdo_compra), 0)
                                FROM core.registro_fase_usuario
                                JOIN core.detalle_voucher ON detalle_voucher.codigo_registro_fase_usuario = registro_fase_usuario.codigo_registro_fase_usuario
                                JOIN core.consumo_voucher ON detalle_voucher.codigo_detalle_voucher = consumo_voucher.codigo_detalle_voucher
                                JOIN core.compra ON consumo_voucher.codigo_compra = compra.codigo_compra
                                JOIN core.acuerdo_compra ON compra.codigo_compra = acuerdo_compra.codigo_compra
                                WHERE registro_fase_usuario.codigo_registro_fase_usuario = rfu_reto3.codigo_registro_fase_usuario
                                AND acuerdo_compra.codigo_estado IN (7, 29)
                            )
                        ELSE 0
                    END )
                    AS acuerdos_validados_innpulsa"),
            DB::raw("
                        (CASE WHEN rfu_reto3.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT COALESCE(SUM(consumo_voucher.valor_consumo_voucher), 0)
                                FROM core.registro_fase_usuario
                                JOIN core.detalle_voucher ON detalle_voucher.codigo_registro_fase_usuario = registro_fase_usuario.codigo_registro_fase_usuario
                                JOIN core.consumo_voucher ON detalle_voucher.codigo_detalle_voucher = consumo_voucher.codigo_detalle_voucher
                                JOIN core.compra ON consumo_voucher.codigo_compra = compra.codigo_compra
                                JOIN core.acuerdo_compra ON compra.codigo_compra = acuerdo_compra.codigo_compra
                                WHERE registro_fase_usuario.codigo_registro_fase_usuario = rfu_reto3.codigo_registro_fase_usuario
                                AND acuerdo_compra.codigo_estado IN (7, 29)
                            )
                        ELSE 0
                    END )
                    AS valor_acuerdos_validados_innpulsa"),
            DB::raw("
                        (CASE WHEN rfu_reto3.codigo_registro_fase_usuario IS NOT NULL
                            THEN
                            (
                                SELECT MAX(actividad_acuerdo.fecha_final_actividad_acuerdo)
                                FROM core.registro_fase_usuario
                                JOIN core.detalle_voucher ON detalle_voucher.codigo_registro_fase_usuario = registro_fase_usuario.codigo_registro_fase_usuario
                                JOIN core.consumo_voucher ON detalle_voucher.codigo_detalle_voucher = consumo_voucher.codigo_detalle_voucher
                                JOIN core.compra ON consumo_voucher.codigo_compra = compra.codigo_compra
                                JOIN core.acuerdo_compra ON compra.codigo_compra = acuerdo_compra.codigo_compra
                                JOIN core.actividad_acuerdo ON actividad_acuerdo.codigo_acuerdo_compra = acuerdo_compra.codigo_acuerdo_compra
                                WHERE registro_fase_usuario.codigo_registro_fase_usuario = rfu_reto3.codigo_registro_fase_usuario
                            )
                        ELSE null END ) AS fecha_final_actividades_acuerdo")
        );
        // User entity
        $query->join('seguridad.usuario as ue', 'registro_convocatoria.codigo_usuario', '=', 'ue.codigo_usuario');
        $query->join('core.entidad', 'ue.codigo_usuario', '=', 'entidad.codigo_usuario');
        $query->leftJoin('core.ciudad as cue', 'ue.codigo_ciudad', '=', 'cue.codigo_ciudad');
        $query->leftJoin('core.sector_interes', 'sector_interes.codigo_sector_interes','=', 'entidad.codigo_sector_interes');
        $query->leftJoin('core.sector_economico', 'sector_economico.codigo_sector_economico','=', 'sector_interes.codigo_sector_economico');
        // User
        $query->join('seguridad.usuario as uo', 'entidad.seg_codigo_usuario', '=', 'uo.codigo_usuario');
        $query->join('core.persona', 'uo.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.ciudad', 'uo.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
        $query->join('core.usuario_institucion', function($join) {
            $join->on('usuario_institucion.codigo_usuario', '=', 'ue.codigo_usuario')
            ->where('usuario_institucion.codigo_institucion', '=', 51);
        });
        $query->join('core.estado', 'estado.codigo_estado', '=', 'registro_convocatoria.codigo_estado');
        $query->join('core.clase_emprendimiento_insti', 'entidad.codigo_clase_empre_insti', '=', 'clase_emprendimiento_insti.codigo_clase_empre_insti');
        $query->join('core.clase_emprendimiento', 'clase_emprendimiento_insti.codigo_clase_emprendimiento', '=', 'clase_emprendimiento.codigo_clase_emprendimiento');
        $query->join('core.dato_entidad', 'usuario_institucion.codigo_usuario_institucion', '=', 'dato_entidad.codigo_usuario_institucion');
        $query->join('core.categoria_proyecto', 'dato_entidad.codigo_categoria_proyecto', '=', 'categoria_proyecto.codigo_categoria_proyecto');
        $query->leftJoin('core.categoria_proyecto as ce', 'dato_entidad.cor_codigo_categoria_proyecto', '=', 'ce.codigo_categoria_proyecto');
        $query->join('core.usuario_encuesta', 'registro_convocatoria.codigo_usuario_encuesta', '=', 'usuario_encuesta.codigo_usuario_encuesta');
        // Momento 1
        $query->join('core.registro_fase_usuario as rfu_reto1', function($join){
            $join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto1.codigo_registro_convocatoria')
            ->where('rfu_reto1.codigo_fase', '=', 253);
        });
        // Momento 2
        $query->leftJoin('core.registro_fase_usuario as rfu_reto12', function($join){
            $join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto12.codigo_registro_convocatoria')
            ->where('rfu_reto12.codigo_fase', '=', 254);
        });
        $query->leftJoin('core.asignacion_jurado', function($join) {
            $join->on('rfu_reto12.codigo_registro_fase_usuario', '=', 'asignacion_jurado.codigo_registro_fase_usuario')
            ->where('asignacion_jurado.codigo_estado', '!=', Estado::getState('removed'));
        });
        $query->leftJoin('core.resultado_evaluacion_emprendimiento', 'asignacion_jurado.codigo_asignacion_jurado', '=', 'resultado_evaluacion_emprendimiento.codigo_asignacion_jurado');
        $query->leftJoin('seguridad.usuario as uev', 'asignacion_jurado.codigo_usuario', '=', 'uev.codigo_usuario');
        $query->leftJoin('core.persona as puev', 'uev.codigo_usuario', '=', 'puev.codigo_usuario');
        // Momento 3
        $query->leftJoin('core.registro_fase_usuario as rfu_reto2', function($join){
            $join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto2.codigo_registro_convocatoria')
            ->where('rfu_reto2.codigo_fase', '=', 255);
        });
        // Momento 4
        $query->leftJoin('core.registro_fase_usuario as rfu_reto3', function($join){
            $join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto3.codigo_registro_convocatoria')
            ->where('rfu_reto3.codigo_fase', '=', 256);
        });
        $query->leftJoin('core.carta_compormiso_compra', 'rfu_reto3.codigo_registro_fase_usuario', '=', 'carta_compormiso_compra.codigo_registro_fase_usuario');
        $query->leftJoin('core.ciudad as ciudadrepresentante', 'carta_compormiso_compra.codigo_ciudad', '=', 'ciudadrepresentante.codigo_ciudad');
        $query->leftJoin('core.detalle_voucher', 'detalle_voucher.codigo_registro_fase_usuario', '=', 'rfu_reto3.codigo_registro_fase_usuario');
        $query->where('registro_convocatoria.codigo_convocatoria', '=', 504);
        $query->where('registro_convocatoria.codigo_estado', '!=', Estado::getState('removed'));
        $query->orderBy('fecha_registro_convocatoria', 'asc');
        $query->orderBy('hora_registro_convocatoria','asc');
        $data = $query->get();
        \Log::info("termino consulta \n");
        // Prepare file
        $filename = sprintf('%s_%s.xlsx', 'reporte_unico_aldea_20', date('YmdHms'));
        $filepath = sprintf('reports/%s/%s/%s', Institucion::institution('innpulsa'), $user->codigo_usuario, $filename);
        \Log::info("empezo excel \n");
        $file = Excel::create($filename, function($excel) use($data) {
            // Set sheet alignement
            $excel->getDefaultStyle()
            ->getAlignment()
            ->setVertical(\PHPExcel_Style_Alignment::HORIZONTAL_CENTER);
            $excel->sheet('Reporte único', function($sheet)  use($data) {
            // One level titles
            $sheet->appendRow([
                'TRANSVERSAL','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','MOMENTO 1','','','','','','','','','','','','','','','','','','','','MOMENTO 2','','','PRUEBA DE TEXTO','','','','','TRANSVERSAL','PRUEBA DE TEXTO','','','','','','','PRUEBA DE TEXTO','','','','',
            ]);
            $sheet->mergeCells('A1:AU1');
            $sheet->mergeCells('AV1:BO1');
            $sheet->mergeCells('BP1:BR1');
            $sheet->mergeCells('BS1:BW1');
            $sheet->mergeCells('BY1:CE1');
            $sheet->mergeCells('CF1:CN1');
            $sheet->cells('A1:AU1', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setAlignment('center');
            });
            $sheet->cell('DB1', function($cell) {
                $cell->setBorder('none', 'none', 'none', 'thin');
            });
            $sheet->cells('AV1:BO1', function($cells) {
                $cells->setBackground('#F5D0A9');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BP1:BR1', function($cells) {
                $cells->setBackground('#F5BCA9');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BS1:BW1', function($cells) {
                $cells->setBackground('#A9A9F5');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BX1', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BY1:CE1', function($cells) {
                $cells->setBackground('#9FF781');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('CF1:CN1', function($cells) {
                $cells->setBackground('#81BEF7');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            // Two level titles
            $sheet->appendRow([
                '','','','','','','','',
                'Emprendedor (No tiene empresa legalmente constituida)',
                '','','','','','','','','','','','','',
                'Persona Jurídica',
                '','','','','','','','','','','','','','','','','','','','','','','','',
                '','','','','','','','','','','','','','','',
                // RETO 2 - RETO 4
                '','','','','','','','','','','','','','','','','','','','',
                // RETO 2 - RETO 3 - RETO 4
                '','','','','',
                // TRANSVERSAL
                '',
                // RETO 3
                '','','','','','','',
                // RETO 4
                '','','','','','','','','',
            ]);
            $sheet->mergeCells('I2:V2');
            $sheet->mergeCells('W2:AQ2');
            $sheet->setBorder('W2:AQ2', 'thin');
            $sheet->cells('A2:AU2', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setAlignment('center');
            });
            $sheet->cells('I2:V2', function($cells) {
                $cells->setBorder('thin', 'thin', 'none', 'thin');
            });
            $sheet->cells('W2', function ($cells) {
                $cells->setBorder('none', 'none', 'none', 'thin');
            });
            $sheet->cells('AI2:AO2', function($cells) {
                $cells->setBorder('none', 'none', 'thin', 'thin');
            });
            $sheet->cells('AV2:BR2', function($cells) {
                $cells->setBackground('#F5D0A9');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('AV2:BO2', function($cells) {
                $cells->setBackground('#F5D0A9');
                $cells->setAlignment('center');
            });
            $sheet->cells('BP2:BR2', function($cells) {
                $cells->setBackground('#F5BCA9');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BY2:CE2', function($cells) {
                $cells->setBackground('#9FF781');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BS2:BW2', function($cells) {
                $cells->setBackground('#A9A9F5');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BX2', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'thin', 'none', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BY2:CE2', function($cells) {
                $cells->setBackground('#9FF781');
                $cells->setAlignment('center');
            });
            $sheet->cells('CF2:CN2', function($cells) {
                $cells->setBackground('#81BEF7');
                $cells->setAlignment('center');
            });
            // Three level titles
            $sheet->appendRow([
                '','','','','','','','',
                '','','','','','','','','','','','','','',
                // Datos de Representante Legal
                'Datos de Representante Legal',
                '','','','','','','','','','','',
                'Datos de Contacto','','','','','','',
                //'Razón Social','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','',
            ]);
            $sheet->setBorder('AI3:AO3', 'thin');
            $sheet->mergeCells('W3:AH3');
            $sheet->mergeCells('AI3:AO3');
            $sheet->cells('W3:AH3', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BP3:BR3', function($cells) {
                $cells->setBackground('#F5BCA9');
                $cells->setAlignment('center');
            });
            $sheet->cells('CF3:CN3', function($cells) {
                $cells->setBackground('#81BEF7');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('AR3:AU3', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BX3', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BS3:BW3', function($cells) {
                $cells->setBackground('#A9A9F5');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('BY3:CE3', function($cells) {
                $cells->setBackground('#9FF781');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('AV3:BO3', function($cells) {
                $cells->setBackground('#F5D0A9');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('AP3:AQ3', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'none', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('AI3:AO3', function($cells) {
                $cells->setBorder('thin', 'none', 'thin', 'thin');
                $cells->setBackground('#A9F5F2');
                $cells->setAlignment('center');
            });
            $sheet->cells('I3:V3', function($cells) {
                $cells->setBackground('#A9F5F2');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            // Three level titles
            $sheet->appendRow([
                'Código Secuencial',
                'Fecha de Postulación/Registro',
                'Tienes empresa legalmente constituida (SI/NO)',
                'Tipo de Postulación (Persona Natural / Persona Jurídica) Proyecto-Empresa',
                'Nombre proyecto/Empresa',
                'Ciudad del emprendimiento',
                'Departamento del emprendimiento',
                'Región',
                'Género',
                'Nombres',
                'Primer Apellido',
                'Segundo Apellido',
                'Tipo de Documento',
                'No. Identificación',
                'Lugar de Expedición',
                'Número de Teléfono',
                'Número de Celular',
                'Correo Electrónico',
                'Ciudad de Residencia',
                'Departamento',
                'Dirección de Correspondencia',
                'Código Postal',
                'Nombres Completos',
                'Apellidos Completos',
                'Tipo de Documento',
                'No. Identificación',
                'Lugar de Expedición',
                'Número de Teléfono',
                'Número de Celular',
                'Correo Electrónico',
                'Ciudad de Residencia',
                'Departamento',
                'Dirección de Domicilio',
                'Nombres',
                'Primer Apellido',
                'Segundo Apellido',
                'Número de Teléfono',
                'Número Celular',
                'Correo Electrónico',
                'Dirección de Correspondencia',
                'Codigo Postal',
                'NIT',
                'Razón Social',
                'CIIU',
                'Actividad Económica',
                'Sector Económico o Industria',
                'Nivel de estudio del Emprendedor o Empresario',
                // Momento 1
                'Empresa constituida',
                'Personería Jurídica',
                'Menos de 7 años',
                'Menos de 7 años - Puntaje obtenido',
                'Más de $100 millones',
                'Proyecciones año 3 $100M + ventas iniciales',
                'Equipo emprendedor',
                'Dedicación 100% líder',
                'No está buscando trabajo',
                'Rango Evaluacion Momento 1',
                'Total Puntaje Final Momento 1',
                'Rango Inferior Momento 1',
                'Rango Superior Momento 1',
                'Sector Económico o Industria Ajustado por Evaluador',
                'Observaciones Evaluación Momento 1',
                'Nombre del Evaluador Momento 1',
                'Fecha de asignación de la postulación al evaluador',
                'Fecha Evaluación Momento 1',
                'Fecha de Notificación',
                'Estado final Momento 1',
                // Momento 2
                'Total Puntaje Final Momento 2',
                'Recomendaciones / Comentarios de Líder Reto 2 a Reto 4',
                'Fecha Notificación Reto 2',
                // RETO 2 - RETO 3 - RETO 4
                'Valor de la Llave en Números',
                'Valor de la Llave en Letras',
                'Categoría de Servicio  1',
                'Categoría de Servicio  2',
                'Categoría de Servicio  3',
                // TRANSVERSAL
                'Estado del Empresario',
                // RETO 3
                'Fecha de aceptación carta de compromiso',
                'Estado de la llave',
                'Número de acuerdos suscritos (validados por iNNpulsa Colombia)',
                'Valor de los acuerdos suscritos (Validados por iNNpulsa Colombia)',
                'Valor recursos liberados',
                'Fecha de finalización servicios',
                'Valor total de los servicios pagados',
                // RETO 4
                '¿Cómo genera ingresos tu empresa o negocio?',
                'Tu empresa o emprendimiento cuenta con',
                'Describe tu producto (bien o servicio) innovador',
                'Tu producto o servicio compite y gana en el mercado debido a',
                '¿Cuál es el estado de desarrollo del producto(bien o servicio), proceso o modelo?',
                'Tu negocio cuenta con un equipo emprendedor o directivo conformado por los siguientes perfiles:',
                'Indica el número de empleados formales de tu empresa o emprendimiento',
                '¿De las ventas de este año, cúanto ha ganado la empresa?',
                'Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador)  en pesos colombianos del año en curso'
            ]);
            $sheet->setBorder('AR4:AU4', 'thin');
            $sheet->setBorder('A4:H4', 'thin');
            $sheet->setBorder('I4:V4', 'thin');
            $sheet->setBorder('W4:AO4', 'thin');
            $sheet->setBorder('AP4:AQ4', 'thin');
            $sheet->setBorder('AV4:BT4', 'thin');
            $sheet->setBorder('BU4:CN4', 'thin');
            $sheet->setBorder('CG4:CK4', 'thin');
            $sheet->setBorder('BX4', 'thin');
            $sheet->setBorder('BY4:CE4', 'thin');
            $sheet->setBorder('CF4:CN4', 'thin');
            $sheet->cells('A3:H3', function ($cells) {
                $cells->setBorder('none', 'none', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
            });
            $sheet->cells('AP4:AQ4', function ($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
            });
            $sheet->cells('BP4:BR4', function($cells) {
                $cells->setBackground('#F5BCA9');
                $cells->setBorder('thin', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('AR4:AU4', function($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
                $cells->setAlignment('center');
            });
            $sheet->cells('CF4:CN4', function($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#81BEF7');
                $cells->setAlignment('center');
            });
            $sheet->cells('BY4:CE4', function($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#9FF781');
                $cells->setAlignment('center');
            });
            $sheet->cells('BS4:BW4', function($cells) {
                $cells->setBackground('#A9A9F5');
                $cells->setBorder('none', 'thin', 'thin', 'thin');
                $cells->setAlignment('center');
            });
            $sheet->cells('I4:V4', function ($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
            });
            $sheet->cells('AV4:BO4', function($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#F5D0A9');
                $cells->setAlignment('center');
            });
            $sheet->cells('A4:H4', function ($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
            });
            $sheet->cells('BX4', function($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
                $cells->setAlignment('center');
            });
            $sheet->cells('W4:AO4', function($cells) {
                $cells->setBorder('none', 'thin', 'thin', 'none');
                $cells->setBackground('#A9F5F2');
                $cells->setAlignment('center');
            });
            foreach ($data as $value) {
                $categorias_marketplace = []; // explode(',', $value->categorias_marketplace)
                if (isset($value->register_phase_2)) {
                foreach ($this->getCategoriesSelected($value->register_phase_2) as $category) {
                    $categorias_marketplace[] = $category->nombre_cat_padre_producto;
                }
                }
                $ciiu = str_pad($value->codigo_sector_interes,4,'0',STR_PAD_LEFT).'-'.$value->nombre_sector_interes;
                $sheet->appendRow([
                $value->numero_registro_convocatoria,
                $value->fecha_registro_convocatoria . " " .$value->hora_registro_convocatoria,
                $value->empresa_constituida,
                $value->nombre_clase_emprendimiento,
                $value->nombre_proyecto,
                $value->ciudad_pregunta,
                $value->distrito_pregunta,
                $value->region_pregunta,
                isset(Usuario::$gender[$value->genero_persona]) ? Usuario::$gender[$value->genero_persona]: '',
                $value->nombre_usuario,
                $value->primer_apellido_persona,
                $value->segundo_apellido_persona,
                $value->tipo_documento,
                $value->numero_documento,
                $value->lugar_expedicion_documento,
                $value->telefono_usuario,
                $value->movil_usuario,
                $value->correo_electronico,
                $value->ciudad_usuario,
                $value->departamento_usuario,
                $value->direccion_usuario,
                $value->codigo_postal_usuario,
                // TRANSVERSAL
                $value->nombre_representante_legal,
                $value->apellidos_representante_legal,
                $value->tipo_identificacion_rep_legal,
                $value->identificacion_rep_legal,
                $value->ciudad_expedicion_epresentante,
                $value->telefono_rep_legal,
                $value->celular_rep_legal,
                $value->correo_rep_legal,
                $value->ciudad_residencia_rep,
                $value->distrito_residencia_rep,
                $value->direccion_rep_legal,
                $value->nombre_usuario,
                $value->primer_apellido_persona,
                $value->segundo_apellido_persona,
                $value->telefono_usuario,
                $value->movil_usuario,
                $value->correo_electronico,
                $value->direccion_usuario ,
                $value->codigo_postal_usuario,
                $value->identificacion_usuario,
                $value->nombre_proyecto,
                $ciiu,
                $value->nombre_sector_economico,
                $value->nombre_categoria_proyecto,
                $value->nivel_estudio_usuario,
                // Momento 1
                $value->empresa_constituida,
                $value->personeria_juridica,
                $value->menos_anos,
                $this->getDifferenceYears($value->codigo_usuario_encuesta),
                $value->total_ano_actual > 100000000 ? money_format("%i", $value->total_ano_actual) : money_format("%i", $value->total_ano_anterior),
                money_format("%i", $value->mas_de_100),
                $value->equipo_emprendedor,
                $value->dedicacion,
                $this->getQuestion7323($value->codigo_usuario_encuesta),
                '',
                $value->rango_reto1,
                $value->puntaje_total_encuesta,
                $value->rango_inferior_reto12,
                $value->rango_superior_reto12,
                $value->nombre_categoria_proyecto_evaluador,
                $value->comentario_resultado_evaluacion,
                $value->nombre_evaluador,
                $value->fecha_asignacion_jurado,
                $value->fecha_resultado_evaluacion,
                $value->notificacion_cambio_registro_fase,
                $value->result_reto12,
                // Momento 2
                '',
                '',
                '',
                // RETO 2 - RETO 3 - RETO 4
                '',
                '',
                '',
                '',
                '',
                // TRANSVERSAL
                '',
                // RETO 3 - RETO 4
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                // RETO 4
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                ]);
            }

            });
        })->string('xlsx');
        \Log::info("Termino excel \n");
        // Store file to s3
        Storage::put($filepath, $file, 'public');
        // File valid
        if(!Storage::has($filepath)) {
            throw new \Exception("Error recuperando xlsx reporte reto monitoreo File($filepath).");
        }
        // Get url
        $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);
        \Log::info("Almaceno archivo \n");
        // Send mail
        $data = [];
        $data['_template'] = 'emails.report';
        $data['_subject'] = 'Reporte único';
        $data['_to'] = $user->correo_electronico;
        $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
        $data['_inst'] = Institucion::institution('innpulsa');
        $data['_url'] = $fileurl;
        SendEmail::notification($data);
        \Log::info("envio correo \n");
        }catch(\Exception $e) {
            \Log::error(sprintf('%s:%s', 'ReportUnicoInnpulsa:Command', $e->getMessage()));
            abort(500);
        }
    }

    public function getQuestion7323($user) {
        $query = RespuestaEncuesta::query();
        $query->select('opcion_encuesta.texto_opcion_encuesta');
        $query->join('core.opcion_encuesta', 'opcion_encuesta.codigo_opcion_encuesta', '=', 'respuesta_encuesta.codigo_opcion_encuesta');
        $query->where('respuesta_encuesta.codigo_pregunta_encuesta', '=', 4392);
        $query->where('respuesta_encuesta.codigo_usuario_encuesta', '=', $user);
        return $query->first()->texto_opcion_encuesta;
    }

    public function getCategoriesSelected($register){
        $categories = [];
        $query = CategoriaProducto::query();
        $query->select('cat_padre_producto.nombre_cat_padre_producto');
        $query->join('core.categoria_producto_insti', function($join) {
            $join->on('categoria_producto.codigo_categoria_producto', '=', 'categoria_producto_insti.codigo_categoria_producto')
                ->where('categoria_producto_insti.codigo_institucion', '=', Institucion::institution('innpulsa'))
                ->where('categoria_producto_insti.codigo_estado', '=', Estado::getState('active'));
        });

        $query->join('core.recom_producto_eval', function($join) use($register){
            $join->on('recom_producto_eval.codigo_categoria_producto', '=', 'categoria_producto_insti.codigo_categoria_producto')
                ->where('recom_producto_eval.codigo_registro_fase_usuario', '=', $register);
        });

        $query->join('core.cat_padre_producto', 'cat_padre_producto.codigo_cat_padre_producto', '=', 'categoria_producto_insti.codigo_cat_padre_producto');

        // Get total posts
        $query->groupBy('cat_padre_producto.codigo_cat_padre_producto');
        // Get posts
        return $query->get();
    }

    /**
	 * Get difference of years
	 */

	 public static function getDifferenceYears($user) {
        $query = RespuestaEncuesta::query();
        $query->select('respuesta_encuesta.texto_respuesta_encuesta', 'respuesta_encuesta.fecha_respuesta_encuesta');
        $query->where('respuesta_encuesta.codigo_pregunta_encuesta', '=', 4283);
        $query->where('respuesta_encuesta.codigo_usuario_encuesta', '=', $user);
        $data = $query->first();

        $response = 0;
        if($data instanceof RespuestaEncuesta) {
            $response__Data = new DateTime($data->texto_respuesta_encuesta);
            $actual__Date = new DateTime($data->fecha_respuesta_encuesta);
            $diff__years = $actual__Date->diff($response__Data);
            if ($diff__years->y > 1 && $diff__years->y < 7) {
                $response = 10;
            }
        }

        return $response;
	 }
}
