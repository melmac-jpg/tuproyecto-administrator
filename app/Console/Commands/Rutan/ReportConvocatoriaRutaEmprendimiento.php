<?php

namespace App\Console\Commands\Rutan;

use Illuminate\Console\Command;
use Illuminate\Database\Eloquent\Collection;

use App\Models\Core\Convocatoria,
    App\Models\Core\RegistroFaseUsuario,
    App\Models\Core\Estado,
    App\Models\Core\Fase,
    App\Models\Seguridad\Usuario,
    App\Models\Param\Institucion,
    App\Models\Core\EvaluacionEmprendimiento,
    App\Models\Core\ResultadoEvaluacionEmprendimiento;

use Log, Storage, Excel, DB, SendEmail, DateTime;

use App\Console\Commands\Reports\Evaluation;

class ReportConvocatoriaRutaEmprendimiento extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reports:convocatoriarutanrutaemprendimiento {user} {institution} {program}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Reporte de convocatorias de rutaN';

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
        $evaluation = 28; //Evaluation of Ruta N

        try {
            $header = $data = [];

            // Valid arguments
            $user = Usuario::find($this->argument('user'));
            if(!$user instanceof Usuario) {
                throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
            }

            $institution = Institucion::find($this->argument('institution'));
            if(!$institution instanceof Institucion) {
                throw new \Exception("Error recuperando institucion {$this->argument('institution')}.");
            }

            $program = Convocatoria::find($this->argument('program'));
            if(!$program instanceof Convocatoria){
                throw new \Exception("Error recuperando programa {$this->argument('program')}.");
            }

            \Log::info("Inicia Consulta \n");
            // Recuperar Usuarios
            $participants = [];
            $query = RegistroFaseUsuario::query();
            $query->select(
                //"fase.codigo_evaluacion_emprendimiento",
                //"registro_fase_usuario.codigo_usuario",
                'convocatoria.codigo_convocatoria',
                'estado.nombre_estado as estado',
                'entity.nombre_usuario as nombre_entidad',
                'entity.nickname_usuario',
                'entidad.codigo_clase_empre_insti',
                //'fase.codigo_fase',
                'fase.nombre_fase',
                'numero_registro_convocatoria',
                'registro_fase_usuario.visualizacion_usuario',
                'registro_fase_usuario.codigo_registro_fase_usuario',
                'person.correo_electronico as correo_electronico_usuario',
                DB::raw("initcap((CASE jurado.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN jurado.nombre_usuario || ' ' || COALESCE(persona_jurado.primer_apellido_persona, '') || ' ' || COALESCE(persona_jurado.segundo_apellido_persona, '') ELSE jurado.nombre_usuario END)) as nombre_jurado"),
                DB::raw("initcap((CASE person.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN person.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE person.nombre_usuario END)) as nombre_usuario"),
                DB::raw("CONCAT(fecha_registro_fase_usuario, ' ', hora_registro_fase_usuario) as fecha_registro_fase_usuario"),
                //DB::raw("trim(initcap(nombre_ciudad) || ' - ' || COALESCE(initcap(distrito_ciudad), '') || ' - ' || COALESCE(pais.codigo_pais, '')) as nombre_ciudad"),
                //DB::raw("COALESCE((puntaje_registro_fase.valor_puntaje_registro_fase), (SELECT puntaje_total_encuesta FROM core.usuario_encuesta WHERE usuario_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta)) as puntaje"),
                'resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion',
                'person.identificacion_usuario',
                'asignacion_jurado.codigo_estado as estado_jurado',
                'entity.identificacion_usuario as nit',
/*                 'evaluacion_item_emprendimiento.codigo_item_evaluacion',
                'opc_eval_pregunta.nombre_opc_eval_pregunta as respuesta',
                'item_evaluacion_emprendimiento.codigo_grupo_item_eval',
                'evaluacion_item_emprendimiento.puntaje_resul_eval_empren', */
            );
    
            $query->join('core.estado', 'registro_fase_usuario.codigo_estado', '=', 'estado.codigo_estado');
            $query->join('core.registro_convocatoria', 'registro_fase_usuario.codigo_registro_convocatoria', '=', 'registro_convocatoria.codigo_registro_convocatoria');
            $query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');
            $query->leftJoin('core.puntaje_registro_fase', 'puntaje_registro_fase.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');

            $query->leftJoin('core.asignacion_jurado', 'asignacion_jurado.codigo_registro_fase_usuario', '=', 'registro_fase_usuario.codigo_registro_fase_usuario');
            $query->leftJoin('seguridad.usuario as jurado', 'jurado.codigo_usuario', '=', 'asignacion_jurado.codigo_usuario');
            $query->leftJoin('core.persona as persona_jurado', 'jurado.codigo_usuario', '=', 'persona_jurado.codigo_usuario');
    
            // User / Program
            $query->join('seguridad.usuario as entity', 'registro_fase_usuario.codigo_usuario', '=', 'entity.codigo_usuario');
            $query->join('core.entidad', 'entity.codigo_usuario', '=', 'entidad.codigo_usuario');
            $query->join('seguridad.usuario as person', 'entidad.seg_codigo_usuario', '=', 'person.codigo_usuario');
            $query->leftJoin('core.persona', 'person.codigo_usuario', '=', 'persona.codigo_usuario');
            $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
            $query->join('core.convocatoria_institucion', function($join) use($institution) {
                    $join->on('convocatoria.codigo_convocatoria', '=', 'convocatoria_institucion.codigo_convocatoria')
                        ->where('convocatoria_institucion.codigo_institucion', '=', $institution->codigo_institucion);
                });
            $query->join('core.encuesta', 'convocatoria.codigo_encuesta', '=', 'encuesta.codigo_encuesta');
    
            // Get Results Evaluation
            $query->join('core.resultado_evaluacion_emprendimiento', function ($join) use ($evaluation) {
                $join->on('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', 'fase.codigo_evaluacion_emprendimiento')
                ->on('resultado_evaluacion_emprendimiento.codigo_asignacion_jurado', '=', 'asignacion_jurado.codigo_asignacion_jurado')
                ->where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', $evaluation);
            });

            $query->where('fase.codigo_evaluacion_emprendimiento', $evaluation);
            $query->whereIn('asignacion_jurado.codigo_estado', [Estado::getState('active'), Estado::getState('evaluated')]);
            //$query->orderBy('numero_registro_convocatoria', 'asc');

            // City / Country
            $query->leftjoin('core.ciudad', 'person.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
            $query->leftjoin('core.pais', 'ciudad.codigo_pais', '=', 'pais.codigo_pais');
    
            $query->where('convocatoria.codigo_convocatoria', $program->codigo_convocatoria);
            $query->where('convocatoria.codigo_estado', Estado::getState('active'));
            $query->orderBy('numero_registro_convocatoria', 'desc');
            $registers = $query->get();

            $questions = ReportConvocatoriaRutaEmprendimiento::getQuestionsEvaluation($evaluation);
            $eval = new Evaluation();
            $groups = $eval->getGroupsEvaluations($institution->codigo_institucion);
            //$evaluation_commentary = EvaluacionEmprendimiento::getCommentaryEvaluation($evaluation);
            //$otherQuestions = EvaluacionEmprendimiento::getOtherQuestions($evaluation);


            // Prepare header
            $header = [];
            $header[] = 'Nº postulación';
            $header[] = 'Nombre entidad';
            $header[] = 'Tipo entidad';
            $header[] = 'Nit';
            $header[] = 'Nombre usuario';
            $header[] = 'Número de cédula';
            $header[] = 'Correo usuario';
            $header[] = 'Fecha asignación fase';
            $header[] = 'Fase';
            $header[] = 'Nombre evaluador';
            $header[] = 'Estado de perfilamiento';

            // Build headers
            $result_text = '';
            foreach ($questions as $item_question) {
                if (isset($item_question->codigo_grupo_item_eval) && !empty($item_question->codigo_grupo_item_eval)) {
                    foreach ($groups as $item_groups) {
                    if ($item_groups->codigo_grupo_item_eval == $item_question->codigo_grupo_item_eval) {
                        $header[] = strip_tags($item_question->nombre_item_evaluacion);
                    }
                    }
                } else {
                    $header[] = strip_tags($item_question->nombre_item_evaluacion);
                }
            }

            //Prepare data
            $data = collect([]);
            foreach ($registers as $register)
            {
                unset($record);
                $record = [];
                $record[] = $register->numero_registro_convocatoria;
                $record[] = $register->nombre_entidad;
                $record[] = $register->codigo_clase_empre_insti == 61 ? 'Empresa' : 'Proyecto';
                $record[] = $register->codigo_clase_empre_insti == 61 ? $register->nit : 'No aplica';
                $record[] = $register->nombre_usuario;
                $record[] = $register->identificacion_usuario;
                $record[] = $register->correo_electronico_usuario;
                $record[] = date('d-m-Y g:i a', strtotime($register->fecha_registro_fase_usuario));
                $record[] = $register->nombre_fase;
                $record[] = $register->nombre_jurado;
                $record[] = Estado::getNameState($register->estado_jurado) == 'evaluated' ? 'Evaluado' : Estado::getNameState($register->codigo_estado);

                $answers = ReportConvocatoriaRutaEmprendimiento::getAnswersEvaluation($register->codigo_resultado_evaluacion);

                foreach ($answers as $item_answers) {
                    if ($register->codigo_resultado_evaluacion == $item_answers->codigo_resultado_evaluacion) {
                        foreach ($questions as $item_questions) {
                            if ($item_questions->codigo_item_evaluacion == $item_answers->codigo_item_evaluacion) {
                                if ($item_questions->codigo_grupo_item_eval == $item_answers->codigo_grupo_item_eval) {
                                    if ($item_answers->codigo_item_evaluacion == 255 || $item_answers->codigo_item_evaluacion == 256
                                        || $item_answers->codigo_item_evaluacion == 258 || $item_answers->codigo_item_evaluacion == 259
                                        || $item_answers->codigo_item_evaluacion == 257 || $item_answers->codigo_item_evaluacion == 261
                                        || $item_answers->codigo_item_evaluacion == 260){
                                            $record[] = $item_answers->respuesta;
                                    }
                                }
                            }
                        }
                    }
                }
                $data[] = $record;
            }


            \Log::info("Fin Consulta \n");
            // Prepare file
            $filename = sprintf('%s_%s_%s_%s.xlsx', 'aplicaciones', '_general_', $program->url_convocatoria, date('YmdHms'));
            $filepath = sprintf('reports/%s/%s/%s', $institution->codigo_institucion, $user->codigo_usuario, $filename);

            $file = Excel::create($filename, function($excel) use($header, $data) {
                $excel->sheet('Aplicaciones', function($sheet) use($header, $data) {
                    // Titles
                    $sheet->appendRow($header);
                    // Data
                    $sheet->rows($data);
                 });
            })->string('xlsx');
            \Log::info("Creo excel \n");

            // Store file to s3
            Storage::put($filepath, $file, 'public');

            // File valid
            if(!Storage::has($filepath)) {
                throw new \Exception("Error recuperando xlsx reporte general convocatoria ruta emprendimiento File($filepath).");
            }

            // Get url
            $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);
            \Log::info("Cargo excel \n");
            // Send mail
            $data = [];
            $data['_template'] = 'emails.report';
            $data['_subject'] = "Reporte general de convocatoria Ruta del Emprendimiento";
            $data['_to'] = $user->correo_electronico;
            $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
            $data['_inst'] = $institution->codigo_institucion;
            $data['_url'] = $fileurl;
            SendEmail::notification($data);

            \Log::info("Envio correo \n");

        }catch(\Exception $e) {
            Log::error(sprintf('%s:%s', 'ReportConvocatoriasRutadelEmprendimiento:command', $e->getMessage()));
            abort(500);
        }
    }

    private static function getQuestionsEvaluation($evaluation) {

        $query = EvaluacionEmprendimiento::query();
        $query->select('evaluacion_emprendimiento.codigo_evaluacion_emprendimiento',
            'evaluacion_emprendimiento.nombre_evaluacion_emprendimiento', 'item_evaluacion_emprendimiento.codigo_item_evaluacion',
            'item_evaluacion_emprendimiento.nombre_item_evaluacion', 'grupo_item_eval.codigo_grupo_item_eval',
            DB::raw("UPPER(grupo_item_eval.nombre_grupo_item_eval) as nombre_grupo_item_eval"));
        $query->join('core.item_evaluacion_emprendimiento', 'item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=','evaluacion_emprendimiento.codigo_evaluacion_emprendimiento');
        $query->leftJoin('core.grupo_item_eval', 'grupo_item_eval.codigo_grupo_item_eval', '=', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');
        $query->where('evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', '=', $evaluation);
        $query->orderBy('item_evaluacion_emprendimiento.codigo_item_evaluacion', 'ASC');
        $data = $query->get();
        return $data;
    }

    private static function getAnswersEvaluation($id_result_evaluation) {

        $query = ResultadoEvaluacionEmprendimiento::query();
        $query->select('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion','opc_eval_pregunta.nombre_opc_eval_pregunta as respuesta',
            'item_evaluacion_emprendimiento.codigo_item_evaluacion', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');
        $query->join('core.evaluacion_item_emprendimiento', 'evaluacion_item_emprendimiento.codigo_resultado_evaluacion', '=', 'resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion');
        $query->join('core.item_evaluacion_emprendimiento', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', '=', 'evaluacion_item_emprendimiento.codigo_item_evaluacion');
        $query->join('core.opc_eval_pregunta', 'opc_eval_pregunta.codigo_opc_eval_pregunta', '=', 'evaluacion_item_emprendimiento.valor_evaluacion_item');
        $query->where('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion', $id_result_evaluation);
        $data = $query->get();

        return $data;
    }
}