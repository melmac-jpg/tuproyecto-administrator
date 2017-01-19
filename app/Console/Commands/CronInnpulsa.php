<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

use Illuminate\Support\Collection as Collection;

use Custom\Innpulsa;

use DB, Lang, App, Log, SendEmail, Response, Input;
use TuProyecto;

use App\Models\Core\Convocatoria, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado, App\Models\Seguridad\Usuario, App\Models\Core\Fase, App\Models\Core\AsignacionJurado, App\Models\Core\ResultadoEvaluation;

class CronInnpulsa extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'croninnpulsa {phase}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command goes from phase to project';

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
        $query = RegistroFaseUsuario::query();
        $query->select("fase.codigo_evaluacion_emprendimiento","observaciones_registro_fase_usuario", "registro_fase_usuario.codigo_registro_fase_usuario", "registro_fase_usuario.codigo_usuario", "fecha_registro_fase_usuario", "hora_registro_fase_usuario", "registro_fase_usuario.codigo_fase", "entity.nombre_usuario as nombre_entidad", "registro_fase_usuario.visualizacion_usuario", "convocatoria.codigo_convocatoria", "codigo_orientacion_convocatoria","entity.nickname_usuario", "person.correo_electronico as correo_electronico", 'url_encuesta', 'encuesta.codigo_encuesta',

            DB::raw('(CASE  WHEN observaciones_registro_fase_usuario IS NULL THEN false ELSE true END) as documentado'),

            DB::raw("(CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END) as nombre_usuario"),

            DB::raw(
                "(CASE fase.codigo_fase WHEN 134 THEN (
                    SELECT
                    SUM(
                        puntaje_opcion_encuesta +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN ( CASE
                            WHEN (
                                (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                FROM core.respuesta_encuesta as r1260
                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260) >= 300000
                            )
                            THEN 7.5 ELSE -7.5
                            END)
                        ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1256 and respuesta_encuesta.codigo_opcion_encuesta = 1668)
                            THEN ( CASE
                            WHEN (
                                (
                                SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0)) FROM core.respuesta_encuesta as resp
                                WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                ) < 300000
                            )
                            THEN -100 ELSE 0
                            END)
                            ELSE 0 END) +
                        (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                            THEN (
                            CASE WHEN (
                                (
                                (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and ( resp.codigo_pregunta_encuesta = 1236 or
                                    (resp.codigo_pregunta_encuesta = 1393 and resp.codigo_opcion_encuesta = 1842
                                    and resp.cor_codigo_opcion_encuesta in (1856, 1857, 1858) )
                                )
                                ) < 300000
                                )
                                AND
                                (
                                (SELECT SUM(COALESCE(resp.texto_respuesta_encuesta::double precision, 0))
                                FROM core.respuesta_encuesta as resp WHERE resp.codigo_usuario = respuesta_encuesta.codigo_usuario
                                and resp.codigo_pregunta_encuesta in (1258, 1259, 1260)
                                ) < 300000
                                )
                            ) THEN -100 ELSE 0 END)
                            ELSE 0 END
                        )
                    )
                    FROM core.respuesta_encuesta
                    INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                    LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                    WHERE respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario AND pregunta_encuesta.codigo_encuesta = convocatoria.codigo_encuesta
                    AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1256, 1395)
                    AND respuesta_encuesta.codigo_estado = 8
                )
                ELSE (
                    SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / t.divisor ), 2)
                    FROM (
                        SELECT codigo_grupo_item_eval,
                        SUM( COALESCE(valor_opc_eval_pregunta, 0) ) AS evaluacion,
                        (CASE codigo_grupo_item_eval
                            WHEN 1 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1249, 1246, 1247)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 2 THEN (
                                    SELECT SUM(
                                        (CASE pregunta_encuesta.codigo_pregunta_encuesta
                                            WHEN 1395
                                            THEN (
                                                (CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
                                                    THEN ( CASE
                                                        WHEN (
                                                            (SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
                                                                FROM core.respuesta_encuesta as r1260
                                                                WHERE r1260.codigo_usuario = respuesta_encuesta.codigo_usuario and r1260.codigo_pregunta_encuesta = 1260
                                                            ) >= 300000
                                                        )
                                                    THEN 7.5 ELSE -7.5 END)
                                                ELSE 0 END)
                                            )
                                            ELSE puntaje_opcion_encuesta
                                        END)
                                    )
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1252, 1253, 1248, 1395)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 3 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1254, 1395, 1256)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                            WHEN 4 THEN (
                                SELECT SUM(puntaje_opcion_encuesta)
                                FROM core.respuesta_encuesta
                                INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
                                LEFT JOIN core.opcion_encuesta ON respuesta_encuesta.codigo_opcion_encuesta = opcion_encuesta.codigo_opcion_encuesta
                                WHERE pregunta_encuesta.codigo_encuesta = 49
                                AND respuesta_encuesta.codigo_usuario = registro_fase_usuario.codigo_usuario
                                AND pregunta_encuesta.codigo_pregunta_encuesta in (1250, 1251)
                                AND respuesta_encuesta.codigo_estado = 8
                            )
                        ELSE 0 END) AS scoring,
                        (CASE codigo_grupo_item_eval
                            WHEN 1 THEN 2
                            WHEN 2 THEN 2
                        ELSE 1 END) AS divisor

                        FROM core.item_evaluacion_emprendimiento
                        LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
                        LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
                        LEFT JOIN core.opc_eval_pregunta ON evaluacion_item_emprendimiento.valor_evaluacion_item = opc_eval_pregunta.codigo_opc_eval_pregunta

                        WHERE
                        item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9
                        AND (resultado_evaluacion_emprendimiento.seg_codigo_usuario = registro_fase_usuario.codigo_usuario OR seg_codigo_usuario IS NULL)

                        GROUP BY codigo_grupo_item_eval
                        ORDER BY codigo_grupo_item_eval
                    ) AS t
                )
            END) AS total_evaluation")
        );

        $query->join('core.fase', 'fase.codigo_fase', '=', 'registro_fase_usuario.codigo_fase');

        // User Program
        $query->join('seguridad.usuario as entity', 'registro_fase_usuario.codigo_usuario', '=', 'entity.codigo_usuario');
        $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
        $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
        $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        $query->join('core.convocatoria_institucion', function($join) {
            $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                ->where('convocatoria_institucion.codigo_institucion', '=', 51)
                ->where('convocatoria_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        $query->leftJoin('core.encuesta', 'convocatoria.codigo_encuesta', '=', 'encuesta.codigo_encuesta');

        switch ($this->argument('phase')) {
            case Fase::getIdPhase('one_challenge'):
                $query-> where('fase.codigo_fase', Fase::getIdPhase('one_challenge'));
            break;
            case Fase::getIdPhase('challenge_1.2'):
                $query-> where('fase.codigo_fase', Fase::getIdPhase('challenge_1.2'));
            break;
        }

        $query-> where('registro_fase_usuario.visualizacion_usuario', false);
        $query-> where('convocatoria.codigo_convocatoria', Innpulsa::$challenge_reto1);
        $query-> where('registro_fase_usuario.codigo_estado', Estado::getState('active'));
        $query-> where('convocatoria.codigo_estado', Estado::getState('active'));
        $data = $query->get();

        DB::beginTransaction();
        try {
            foreach ($data as $user) {

                $registerPhase = RegistroFaseUsuario::find($user->codigo_registro_fase_usuario);
                if(!$registerPhase instanceof RegistroFaseUsuario) {
                    abort(404);
                }
                switch ($user->codigo_fase) {
                    case Fase::getIdPhase('one_challenge'):
                        if($user->total_evaluation <= 55) {
                            $data = [];
                            $data['_template'] = 'emails.program.notification';
                            $data['_subject'] = 'Conoce los resultados de tu aplicación Reto1 - ALDEA';
                            // Data Template
                            $data['comment'] = Lang::get('program.mail.body');
                            $data['_to'] = 'xindykatalina@gmail.com';
                            $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
                            $data['_inst'] = 51;
                            $data['_url_action'] = sprintf("/%s/%s/%s", 'proyecto',$user->nickname_usuario,'convocatorias');
                            SendEmail::notification($data);

                            $registerPhase->visualizacion_usuario = true;

                        }else{
                            // phase 1 complete
                            $registerPhase->codigo_estado = Estado::getState('complete');

                            // Insert Register Phase User
                            $register = new RegistroFaseUsuario;
                            $register->codigo_fase = Fase::getIdPhase('challenge_1.2');
                            $register->codigo_usuario = $registerPhase->codigo_usuario;
                            $register->fecha_registro_fase_usuario = $registerPhase->fecha_registro_fase_usuario;
                            $register->hora_registro_fase_usuario = $registerPhase->hora_registro_fase_usuario;
                            $register->codigo_estado = Estado::getState('active');
                            $register->visualizacion_usuario = false;
                            $register->save();

                            $jury = collect([157400, 81952, 164873, 165254, 154947]);

                            // Insert Assignment
                            $assignment = new AsignacionJurado;
                            $assignment->codigo_usuario =  $jury->random();
                            $assignment->codigo_estado = Estado::getState('active');
                            $assignment->fecha_asignacion_jurado = date('Y-m-d');
                            $assignment->hora_asignacion_jurado = date('H:i:s');
                            $assignment->codigo_registro_fase_usuario = $register->codigo_registro_fase_usuario;
                            $assignment->save();
                        }

                    break;

                    case Fase::getIdPhase('challenge_1.2'):

                        $evaluation = ResultadoEvaluation::where('seg_codigo_usuario', $registerPhase->codigo_usuario)->where('codigo_evaluacion_emprendimiento',$user->codigo_evaluacion_emprendimiento)->first();

                        if($evaluation instanceof ResultadoEvaluation){
                            if($user->total_evaluation >= 60 && $user->total_evaluation <= 85){
                                // phase 1.2 complete
                                $registerPhase->codigo_estado = Estado::getState('complete');

                                // Insert Register Phase User
                                $register = new RegistroFaseUsuario;
                                $register->codigo_fase = Fase::getIdPhase('two_challenge');
                                $register->codigo_usuario = $registerPhase->codigo_usuario;
                                $register->fecha_registro_fase_usuario = date('Y-m-d');
                                $register->hora_registro_fase_usuario = date('H:i:s');
                                $register->codigo_estado = Estado::getState('active');
                                $register->visualizacion_usuario = false;
                                $register->save();
                            }
                            $data = [];
                            $data['_template'] = 'emails.program.notification';
                            $data['_subject'] = 'Conoce los resultados de tu aplicación Reto1 - ALDEA';
                            // Data Template
                            $data['comment'] = Lang::get('program.mail.body');
                            $data['_to'] = 'xindykatalina@gmail.com';
                            $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
                            $data['_inst'] = 51;
                            $data['_url_action'] = sprintf("/%s/%s/%s", 'proyecto',$user->nickname_usuario,'convocatorias');
                            SendEmail::notification($data);

                            $onePhase = RegistroFaseUsuario::where('codigo_fase', Fase::getIdPhase('one_challenge'))->where('codigo_usuario',$registerPhase->codigo_usuario)->first();
                            $onePhase->visualizacion_usuario = true;
                            $onePhase->save();

                            $registerPhase->visualizacion_usuario = true;  
                        }
                    break;

                    case Fase::getIdPhase('two_challenge'):
                        //
                    break;

                    case Fase::getIdPhase('three_challenge'):
                        //
                    break;

                    case Fase::getIdPhase('four_challenge'):
                        //
                    break;

                }
                $registerPhase->save();
            }
            // Commit Transaction
            DB::commit();
            return response()->json(['success' => true, 'message' => 'Cambio de fase']);
        }catch(\Exception $e){
            DB::rollback();
            Log::error(sprintf('%s:%s', 'Email reporte notification', $e->getMessage()));
            return response()->json(['success' => false, 'errors' => 'Ocurrio un error al momento de enviar el mail']);
        }  
    }
}
