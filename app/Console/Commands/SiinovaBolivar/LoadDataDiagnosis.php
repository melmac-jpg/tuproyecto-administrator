<?php

/**
 * Rutina cargue de datos (diagnóstico) para Bolivar.
 * @author Harold Rodríguez <hartuproyecto@gamil.com>
 */

namespace App\Console\Commands\SiinovaBolivar;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

use App, AWS, Config, DB, DateTime, Excel, Hash, Log, Storage, SendEmail, TuProyecto;

use App\Models\Core\ClaseEmprendimiento,
    App\Models\Core\ClaseEmprendimientoInstitucion,
    App\Models\Core\DatoEntidad,
    App\Models\Core\Entidad,
    App\Models\Core\Estado,
    App\Models\Core\Persona,
    App\Models\Core\OcupacionPersona,
    App\Models\Core\PrivacidadContenido,
    App\Models\Core\ProfesionPersona,
    App\Models\Core\RegistroConvocatoria,
	App\Models\Core\ResultadoEvaluacionEmprendimiento,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Param\Institucion,
    App\Models\Seguridad\Rol,
    App\Models\Seguridad\RolUsuario,
    App\Models\Seguridad\Usuario;

use App\Console\Commands\LoadSurvey\CargaEncuesta,
    App\Console\Commands\LoadEntities\CargaEntidad,
    App\Console\Commands\LoadEvaluation\CargaEvaluacion,
    App\Console\Commands\LoadUsers\CargaUsuarios;

use App\Custom\Siinova;

class LoadDataDiagnosis extends Command
{
    /**
     * The name and signature of the console command.
     * @var string
     */
    protected $signature = 'siinova:loadDiagnosis';

    /**
     * The console command description.
     * @var string
     */
    protected $description = 'Cargue De Diagnóstico Y Evaluación';

    protected $LogValidateResponses = '';
    protected $LogValidateResponsesEval = '';

    public static $id_group = [58, 59, 60, 61, 62];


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
        Log::info('Iniciando Cargue Diagnóstico Siinova ....');

        define("ID_INSTITUTION", Institucion::institution('siinova'));
        define("ID_SURVEY", 292); // encuesta 292
        define("ID_ANNOUNCEMENT", 652); //convocatoria 652 diagnóstico bolivar
        define("ID_ANNOUNCEMENT_INIT", 648); //convocatoria inicial 648 bolivar
        define("ID_PHASE", 367); // fase registro 367 convocatoria diagnóstico
        define("EMAIL_EVALUATOR", 'angelicasaumeth2@gmail.com'); //email del evaluador
        define("ID_EVALUATION", 30); // codigo evaluacion


        //Variable $history guarda las acciones ejecutadas en la rutina.
        $history = array();

        Excel::load('diagnosis_bolivar.xlsx', function($reader) use($history) {
            $results = $reader->get()->toArray();

            //array log
            $log = [];
            $log['postulacion'] = '';
            $log['diagnostico'] = '';
            $log['evaluacion']  = '';

            foreach($results as $key => $resul){

                Log::info("Registrando postulación: " . $resul['postulacion']);

                $log['postulacion'] = $resul['postulacion'];

                $query = RegistroConvocatoria::query();
                $query->join('core.registro_fase_usuario as rfu', 'rfu.codigo_registro_convocatoria', '=', 'registro_convocatoria.codigo_registro_convocatoria');
                $query->where('registro_convocatoria.numero_registro_convocatoria', $resul['postulacion']);
                $query->where('registro_convocatoria.codigo_convocatoria', ID_ANNOUNCEMENT_INIT);
                $registers = $query->get();

                DB::beginTransaction();
                try {
                        $codigo_usuario_entidad = $registers[0]['codigo_usuario'];

                        $user = $this->getUser($codigo_usuario_entidad);

                        //validate responses convocatory for register
                        $inscription = $this->validateResponsesOfConvocatory($resul);

                        if ($inscription[0]) {

                            //upload of convocatory responses
                            $data_for_inscription = new \stdClass();
                            $data_for_inscription->codigo_usuario = $codigo_usuario_entidad;
                            $data_for_inscription->email_evaluator = EMAIL_EVALUATOR;
                            $data_for_inscription->codigo_encuesta = ID_SURVEY;
                            $data_for_inscription->codigo_convocatoria = ID_ANNOUNCEMENT;
                            $data_for_inscription->codigo_institucion = ID_INSTITUTION;
                            $data_for_inscription->id_phase = ID_PHASE;
                            $data_for_inscription->has_evaluation = true;
                            $data_for_inscription->answers_form_convocatory = $inscription[1];

                            if($data_for_inscription->has_evaluation) {
                                $data_for_evaluation_phase = CargaEncuesta::store($data_for_inscription);
                            }else {
                                CargaEncuesta::store($data_for_inscription);
                            }

                            Log::info("Ha realizado el diagnóstico");

                            $log['diagnostico'] = 'Ha realizado el diagnóstico';
                        }
                        else {
                            $log['diagnostico'] = 'No ha realizado el diagnóstico, revisar respuestas';
                        }

                        //validate responses of evaluation
                        $evaluation = $this->validateResponsesEvaluation($resul);

                        if ($evaluation[0]) {

                            $user_evaluator = $this->getEmailUsuario(EMAIL_EVALUATOR);

                            //upload of convocatory responses
                            $data_for_evaluation = new \stdClass();
                            $data_for_evaluation->codigo_asignacion_jurado = $data_for_evaluation_phase->id_assignment_jury;
                            $data_for_evaluation->id_user_evaluator = $user_evaluator->codigo_usuario;
                            $data_for_evaluation->answers_form_evaluation = $evaluation[1];
                            $data_for_evaluation->id_institution = ID_INSTITUTION;
                            $data_for_evaluation->id_evaluation = ID_EVALUATION;

                            $id_answer_evaluation = CargaEvaluacion::update($data_for_evaluation);

                            Log::info('Se efectua la evaluación por: ' . EMAIL_EVALUATOR);

                            $log['evaluacion'] = 'Se efectua la evaluación por: ' . EMAIL_EVALUATOR;

                        }
                        else {
                            $log['evaluacion'] = 'No se efectua la evaluación';
                        }

                        // Send notification to new user
                        $data = [];
                        $data['_inst'] = ID_INSTITUTION;
                        $data['_to'] = $user->correo_electronico;
                        $data['_to_name'] = $this->getNameUser($user->codigo_usuario);
                        $data['_subject'] = 'REGISTRO USUARIO';
                        $data['_template'] = 'emails.user.restorepassword';
                        $data['_change_password']  = '/password/email';
                        SendEmail::notification($data);

                        DB::commit();

                        $answers =$this->getScoring($id_answer_evaluation);

                        $data_pdf = [];
                        $data_pdf['title'] = "Diagnóstico De Radar";
                        $data_pdf['answers'] = $answers;
                        $data_pdf['institution_logo'] = $this->getInstituionLogo(ID_INSTITUTION);
                        $data_pdf['name_entity'] = $this->getNameEntity($codigo_usuario_entidad);

                        // Prepara pdf
                        $pdf = App::make('dompdf.wrapper');

                        if ( !is_bool($answers) ) {
                            $pdf->loadHTML(view('emails.diagnosis.siinovapdf.layout', $data_pdf));

                            $s3 = AWS::createClient('s3');
                            $bucket = 'static.tuproyecto.com';
                            if(!$s3->doesBucketExist($bucket)) {
                                $s3->createBucket(['Bucket' => $bucket]);
                            }

                            $file_name = sprintf('%s_%s_%s.pdf', 'diagnostico', $user->codigo_usuario.'_', ID_INSTITUTION);
                            $key = sprintf('%s/%s/%s/%s', 'documents', 'diagnosticos', 'siinova', $file_name);

                            $result = $s3->putObject([
                                'Bucket' => $bucket,
                                'Key'    => $key,
                                'Body'   => $pdf->output(),
                                'ACL'    => 'public-read'
                            ]);

                            $url_pdf = $result['ObjectURL'];

                            // Send notification and attach pdf
                            $data = [];
                            $data['_inst']     = ID_INSTITUTION;
                            $data['_to']       = $user->correo_electronico;
                            $data['_to_name']  = $this->getNameUser($user->codigo_usuario);
                            $data['_subject']  = 'REPORTE DIAGNÓSTICO';
                            $data['_template'] = 'emails.user.diagnosis';
                            $data['_fileurl'] = $url_pdf;
                            SendEmail::notification($data);
                            die;
                            $log['notificacion'] = 'Se envío correo del diagnositco en pdf al emprendedor';
                        }
                        else {
                            $log['notificacion'] = 'No envío correo del diagnositco en pdf al emprendedor';
                            Log::info('no entro');
                        }
                    }
                    catch (\Exception $e) {
                        DB::rollback();
                        Log::info('Error catch LoadDataDiagnosis Siinova');
                        Log::error($e->getMessage());
                        die;
                    }

                $history[] = [
                    'correo'          => $user->correo_electronico,
                    'postulacion'     => $log['postulacion'],
                    'diagnostico'     => $log['diagnostico'],
                    'evaluacion'      => $log['evaluacion'],
                    'notificacion'    => $log['notificacion']
                ];
            }

            $filename = sprintf('%s_%s.xlsx', 'reporte_cargue_datos', date('YmdHms'));
            $filepath = sprintf('reports/%s/%s', ID_INSTITUTION, $filename);


            $file = Excel::create($filename, function($excel) use ($history) {
                $excel->sheet('data', function($sheet)  use($history) {
                    $sheet->setAllBorders('thin');
                    $array = array(
                        'Correo',
                        'Postulacion Inicial',
                        'Diagnostico',
                        'Evaluacion',
                        'Notificación Diagnóstico'
                    );

                    $sheet->rows(array(
                        $array,
                    ));

                    foreach ($history as $value) {
                        $sheet->appendRow([
                            $value['correo'],
                            $value['postulacion'],
                            $value['diagnostico'],
                            $value['evaluacion'],
                            $value['notificacion']
                        ]);
                    }

                });
            })->string('xlsx');

            // Store file to s3
            Storage::put($filepath, $file, 'public');
            // File valid
            if(!Storage::has($filepath)) {
            throw new \Exception("Error recuperando xls reporte ($filepath).");
            }
            // Get url
            $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);

            // Send notification
            $data = [];
            $data['_inst'] = ID_INSTITUTION;
            $data['_to'] = 'monica.carrillo@ocaribe.email';
            $data['to_copy'] = ['administracion@tuproyecto.com', "testertuproyecto@gmail.com"];
            $data['_to_name'] = 'BOLIVAR SIINOVA';
            $data['_subject'] = 'CARGA DE DATOS DIAGNOSTICO';
            $data['_template'] = 'emails.user.reportnotification';
            $data['_fileurl'] = $fileurl;

            SendEmail::notification($data);

        });
        \Log::info("Finalizo");
    }
    /**
     * Valida las respuestas adjuntas en .xslx de la convocatoria.
     * @access private
     * @param array $resul
     * @return array
     */
    private function validateResponsesOfConvocatory($resul): array
    {
        Log::info('Validando datos de la convocatoria...');

        $history = array();
        $homologate = array();

        $data_survey = [];
        $data_survey[6336] = trim($resul['descripcion_actividad_economica']);
        $data_survey[6337] = $this->getIdOption($resul['actividad_economica'], 2);
        $data_survey[6338] = trim($resul['servicio_principal']);
        $data_survey[6339] = trim($resul['producto_principal']);
        $data_survey[6340] = $this->getIdOption($resul['produce_subproducto'], 2);
        $data_survey[6341] = trim($resul['indique_subproducto']);
        $data_survey[6342] = $this->getIdOption($resul['centros_acopio'], 2);
        $data_survey[6343] = $this->getIdOption($resul['planta_transformacion'], 2);
        $data_survey[6344] = $this->getIdOption($resul['planea_produccion'], 2);
        $data_survey[6345] = $this->getIdOption($resul['linea_proceso'], 2);
        $data_survey[6346] = $this->getIdOption($resul['obstaculos_linea'], 2);
        $data_survey[6347] = $this->getIdOption($resul['acciones_mejora'], 2);
        $data_survey[6348] = $this->getIdOption($resul['conoce_calidad_minima'], 2);
        $data_survey[6349] = $this->getIdOption($resul['conoce_calidad_diferencial'], 2);
        $data_survey[6350] = $this->getIdOption($resul['implemento_mejoras'], 2);
        $data_survey[6351] = $this->getIdOption($resul['producto_cumple'], 2);
        $data_survey[6352] = $this->getIdOption($resul['materias_primas_cumplen'], 2);
        $data_survey[6353] = $this->getIdOption($resul['conoce_tramites_permisos'], 2);
        $data_survey[6354] = trim($resul['comentario_tramites_permisos']);
        $data_survey[6355] = trim($resul['requisitos_no_cumple']);
        $data_survey[6356] = $this->getIdOption($resul['identifca_proveedores'], 2);
        $data_survey[6357] = $this->getIdOption($resul['acuerdos_proveedores'], 2);
        $data_survey[6358] = $this->getIdOption($resul['nueva_organizacion_21_22'], 2);
        $data_survey[6359] = $this->getIdOption($resul['nuevo_bien_servicio_nacional'], 2);
        $data_survey[6360] = $this->getIdOption($resul['nuevo_bien_servicio_internacional'], 2);
        $data_survey[6361] = $this->getIdOption($resul['indetifica_recursos'], 2);
        $data_survey[6365] = $this->getIdOption($resul['realiza_control_calidad'], 2);
        $data_survey[6362] = trim($resul['indique_control']);
        $data_survey[6363] = $this->getIdOption($resul['implementa_adecuaciones'], 2);
        $data_survey[6364] = trim($resul['adecuaciones_requeridas']);
        $data_survey[6366] = $this->getIdOption($resul['controla_tiempos_produccion'], 2);
        $data_survey[6367] = $this->getIdOption($resul['controles_en_proceso'], 2);
        $data_survey[6368] = $this->getIdOption($resul['reduce_residuos'], 2);
        $data_survey[6369] = $this->getIdOption($resul['tiene_estructura_organizativa'], 2);
        $data_survey[6370] = $this->getIdOption($resul['empleados_afiliados_aportes'], 2);
        $data_survey[6371] = $this->getIdOption($resul['evalua_caja_capital'], 2);
        $data_survey[6372] = $this->getIdOption($resul['desarrollo_proyecto_innovacion'], 2);
        $data_survey[6374] = trim($resul['describa_proyecto_innovacion']);
        $data_survey[6373] = $this->getIdOption($resul['estado_proyecto'], 2);

        if ($resul['areas_innovacion_producto_servicio'] == '14034-Mejoramiento de producto(s) y/o servicio(s) (calidad, funcionalidad, presentación).') {
            $data_survey[6464] = '14034';
        }elseif ($resul['areas_innovacion_producto_servicio'] == '14035-Desarrollo de nuevos productos y servicios exitosos.') {
            $data_survey[6464] = '14035';
        }elseif ($resul['areas_innovacion_producto_servicio'] == '14034-Mejoramiento de producto(s) y/o servicio(s) (calidad, funcionalidad, presentación).14035-Desarrollo de nuevos productos y servicios exitosos.') {
            $data_survey[6464] = $this->getOption('14034-14035');
        }

        if ($resul['areas_innovacion_mercado'] == '14036-Mantener su nivel de participación en el mercado.') {
            $data_survey[6465] = '14036';
        }elseif ($resul['areas_innovacion_mercado'] == '14037-Ingresar a nuevos nichos de mercado.') {
            $data_survey[6465] = '14037';
        }elseif ($resul['areas_innovacion_mercado'] == '14036-Mantener su nivel de participación en el mercado.14037-Ingresar a nuevos nichos de mercado.') {
            $data_survey[6465] = $this->getOption('14036-14037');
        }

        $data_survey[6466] = $this->getOption($resul['areas_innovacion_procesos']);
        $data_survey[6467] = trim($resul['otros_impactos']);

        //[6375]pregunta [13839]columna [13829]fila
        $data_survey[6375][13839][13829] = trim($resul['personas_doctorado_2021']);
        $data_survey[6375][13840][13829] = trim($resul['personas_doctorado_2022']);
        $data_survey[6375][13839][13830] = trim($resul['personas_maestria_2021']);
        $data_survey[6375][13840][13830] = trim($resul['personas_maestria_2022']);
        $data_survey[6375][13839][13831] = trim($resul['personas_especializacion_2021']);
        $data_survey[6375][13840][13831] = trim($resul['personas_especializacion_2022']);
        $data_survey[6375][13839][13832] = trim($resul['personas_universitario_2021']);
        $data_survey[6375][13840][13832] = trim($resul['personas_universitario_2022']);
        $data_survey[6375][13839][13833] = trim($resul['personas_tecnologo_2021']);
        $data_survey[6375][13840][13833] = trim($resul['personas_tecnologo_2022']);
        $data_survey[6375][13839][13834] = trim($resul['personas_tecnico_2021']);
        $data_survey[6375][13840][13834] = trim($resul['personas_tecnico_2022']);
        $data_survey[6375][13839][13835] = trim($resul['personas_secundaria_2021']);
        $data_survey[6375][13840][13835] = trim($resul['personas_secundaria_2022']);
        $data_survey[6375][13839][13836] = trim($resul['personas_primaria_2021']);
        $data_survey[6375][13840][13836] = trim($resul['personas_primaria_2022']);
        $data_survey[6375][13839][13837] = trim($resul['personas_ninguno_2021']);
        $data_survey[6375][13840][13837] = trim($resul['personas_ninguno_2022']);

        $data_survey[6376][13850][13841] = trim($resul['inversion_tecnica_consultoria_2021']);
        $data_survey[6376][13851][13841] = trim($resul['inversion_tecnica_consultoria_2022']);
        $data_survey[6376][13850][13842] = trim($resul['inversion_formacion_2021']);
        $data_survey[6376][13851][13842] = trim($resul['inversion_formacion_2022']);
        $data_survey[6376][13850][13843] = trim($resul['inversion_sistemas_info_teleco_2021']);
        $data_survey[6376][13851][13843] = trim($resul['inversion_sistemas_info_teleco_2022']);
        $data_survey[6376][13850][13844] = trim($resul['inversion_estudios_mercado_2021']);
        $data_survey[6376][13851][13844] = trim($resul['inversion_estudios_mercado_2022']);
        $data_survey[6376][13850][13845] = trim($resul['inversion_actividades_id_2021']);
        $data_survey[6376][13851][13845] = trim($resul['inversion_actividades_id_2022']);
        $data_survey[6376][13850][13846] = trim($resul['inversion_trans_tecnologia_2021']);
        $data_survey[6376][13851][13846] = trim($resul['inversion_trans_tecnologia_2022']);
        $data_survey[6376][13850][13847] = trim($resul['inversion_ing_disenio_2021']);
        $data_survey[6376][13851][13847] = trim($resul['inversion_ing_disenio_2022']);
        $data_survey[6376][13850][13848] = trim($resul['inversion_desarrollo_prototipos_2021']);
        $data_survey[6376][13851][13848] = trim($resul['inversion_desarrollo_prototipos_2022']);
        $data_survey[6376][13850][13849] = trim($resul['inversion_registro_propiedad_2021']);
        $data_survey[6376][13851][13849] = trim($resul['inversion_registro_propiedad_2022']);

        $data_survey[6377] = $this->getOption($resul['gestiono_inovaciones']);
        $data_survey[6378] = $this->getOption($resul['relacion_actores_2021_2022']);
        $data_survey[6379] = trim($resul['relacion_actores_otros']);

        $data_survey[6380] = $this->getOption($resul['cooperacion_2021_2022']);
        $data_survey[6381] = trim($resul['otra_cooperacion_2021_2022']);

        $data_survey[6382][13889][13886] = trim($resul['inversion_capacitacion_doctorado_2021']);
        $data_survey[6382][13890][13886] = trim($resul['inversion_capacitacion_doctorado_2022']);
        $data_survey[6382][13889][13887] = trim($resul['inversion_capacitacion_maestria_2021']);
        $data_survey[6382][13890][13887] = trim($resul['inversion_capacitacion_maestria_2022']);
        $data_survey[6382][13889][13888] = trim($resul['inversion_capacitacion_especializada_2021']);
        $data_survey[6382][13890][13888] = trim($resul['inversion_capacitacion_especializada_2022']);

        /*  if (empty($data_survey[6320])) {
            Log::info("6320");
            array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con dirección" . "\n");
        }

        if (empty($data_survey[6321])) {
            Log::info("6321");
            array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono" . "\n");
        }

        if (empty($data_survey[6323])) {
            $data_survey[6323] = "Sin Registro";
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con usuario_red_social" . "\n");
        }

        if (is_null($data_survey[6324])) {
            array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con zodes-municipio" . "\n");
        }

        if (empty($data_survey[6325][13730][13727])) {
            $data_survey[6325][13730][13727] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 1" . "\n");
        }

        if (empty($data_survey[6325][13730][13728])) {
            $data_survey[6325][13730][13728] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 1" . "\n");
        }

        if (empty($data_survey[6325][13730][13729])) {
            $data_survey[6325][13730][13729] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 1" . "\n");
        }

        if (empty($data_survey[6325][13731][13727])) {
            $data_survey[6325][13731][13727] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 2" . "\n");
        }

        if (empty($data_survey[6325][13731][13728])) {
            $data_survey[6325][13731][13728] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 2" . "\n");
        }

        if (empty($data_survey[6325][13731][13729])) {
            $data_survey[6325][13731][13729] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 2" . "\n");
        }

        if (empty($data_survey[6325][13732][13727])) {
            $data_survey[6325][13732][13727] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 3" . "\n");
        }

        if (empty($data_survey[6325][13732][13728])) {
            $data_survey[6325][13732][13728] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 3" . "\n");
        }

        if (empty($data_survey[6325][13732][13729])) {
            $data_survey[6325][13732][13729] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 3" . "\n");
        }

        if (empty($data_survey[6325][13733][13727])) {
            $data_survey[6325][13733][13727] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 4" . "\n");
        }

        if (empty($data_survey[6325][13733][13728])) {
            $data_survey[6325][13733][13728] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 4" . "\n");
        }

        if (empty($data_survey[6325][13733][13729])) {
            $data_survey[6325][13733][13729] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 4" . "\n");
        }

        if (empty($data_survey[6326][13737][13734])) {
            $data_survey[6326][13737][13734] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 5" . "\n");
        }

        if (empty($data_survey[6326][13737][13735])) {
            $data_survey[6326][13737][13735] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 5" . "\n");
        }

        if (empty($data_survey[6326][13737][13736])) {
            $data_survey[6326][13737][13736] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 5" . "\n");
        }

        if (empty($data_survey[6326][13738][13734])) {
            $data_survey[6326][13738][13734] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 6" . "\n");
        }

        if (empty($data_survey[6326][13738][13735])) {
            $data_survey[6326][13738][13735] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 6" . "\n");
        }

        if (empty($data_survey[6326][13738][13736])) {
            $data_survey[6326][13738][13736] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 6" . "\n");
        }

        if (empty($data_survey[6326][13739][13734])) {
            $data_survey[6326][13739][13734] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 7" . "\n");
        }

        if (empty($data_survey[6326][13739][13735])) {
            $data_survey[6326][13739][13735] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 7" . "\n");
        }

        if (empty($data_survey[6326][13739][13736])) {
            $data_survey[6326][13739][13736] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 7" . "\n");
        }

        if (empty($data_survey[6326][13740][13734])) {
            $data_survey[6326][13740][13734] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 8" . "\n");
        }

        if (empty($data_survey[6326][13740][13735])) {
            $data_survey[6326][13740][13735] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 8" . "\n");
        }

        if (empty($data_survey[6326][13740][13736])) {
            $data_survey[6326][13740][13736] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 8" . "\n");
        }

        if (empty($data_survey[6327][13744][13741])) {
            $data_survey[6327][13744][13741] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 9" . "\n");
        }

        if (empty($data_survey[6327][13744][13742])) {
            $data_survey[6327][13744][13742] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 9" . "\n");
        }

        if (empty($data_survey[6327][13744][13743])) {
            $data_survey[6327][13744][13743] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 9" . "\n");
        }

        if (empty($data_survey[6327][13745][13741])) {
            $data_survey[6327][13745][13741] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 10" . "\n");
        }

        if (empty($data_survey[6327][13745][13742])) {
            $data_survey[6327][13745][13742] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 10" . "\n");
        }

        if (empty($data_survey[6327][13745][13743])) {
            $data_survey[6327][13745][13743] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 10" . "\n");
        }
        if (empty($data_survey[6327][13746][13741])) {
            $data_survey[6327][13746][13741] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 11" . "\n");
        }

        if (empty($data_survey[6327][13746][13742])) {
            $data_survey[6327][13746][13742] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 11" . "\n");
        }

        if (empty($data_survey[6327][13746][13743])) {
            $data_survey[6327][13746][13743] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 11" . "\n");
        }

        if (empty($data_survey[6327][13747][13741])) {
            $data_survey[6327][13747][13741] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 12" . "\n");
        }

        if (empty($data_survey[6327][13747][13742])) {
            $data_survey[6327][13747][13742] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 12" . "\n");
        }

        if (empty($data_survey[6327][13747][13743])) {
            $data_survey[6327][13747][13743] = 'Sin Registro';
            array_push($homologate, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 12" . "\n");
        }

        $this->LogValidateResponses .= implode($history); */

        //Storage::disk('local')->put("LogSiinova/LoadUserResponses.txt", $this->LogValidateResponses);

        \Log::info("Finaliza la validacion de datos (convocatoria)...");

        if (count($history) > 0) {
            \Log::info("Hay datos erroneos (convocatoria)...");
            die;
            return [ false, $data_survey ];
        }

        if (count($homologate) > 0) {
            \Log::info("No hay datos erroneos (convocatoria)...");
            \Log::warning("Hay datos homologados por \"Sin Registro\" (convocatoria)...");
            return [ true, $data_survey ];
        }

        \Log::info("No hay datos erroneos (convocatoria)...");
        return [ true, $data_survey ];
        // }
    }
    /**
     * Valida las respuestas adjuntas en .xslx de la evaluación.
     * @access private
     * @param array $resul
     * @return array
     */
    private function validateResponsesEvaluation($resul): array
    {
        Log::info('Validando datos de la evaluación...');

        // the keys would should the codigo_item_evaluacion
        $history_evaluation = array();
        $data_evaluation= [];
        $data_evaluation[311] = $this->getIdOption($resul['concepto_innovacion'], 2);
        $data_evaluation[312] = $this->getIdOption($resul['estrategia_innovacion'], 2);
        $data_evaluation[313] = $this->getIdOption($resul['vision_inovacion'], 2);
        $data_evaluation[314] = $this->getIdOption($resul['objetivos_innovacion'], 2);
        $data_evaluation[315] = $this->getIdOption($resul['prioridades_innovacion'], 2);
        $data_evaluation[316] = $this->getIdOption($resul['comunicaciones_innovacion'], 2);
        $data_evaluation[317] = $this->getIdOption($resul['tiempo_innovacion'], 2);
        $data_evaluation[318] = $this->getIdOption($resul['fomento_creatividad'], 2);
        $data_evaluation[319] = $this->getIdOption($resul['formacion_innovar'], 2);
        $data_evaluation[320] = $this->getIdOption($resul['herramientas_informacion'], 2);
        $data_evaluation[321] = $this->getIdOption($resul['recepcion_ideas'], 2);
        $data_evaluation[322] = $this->getIdOption($resul['proceso_evaluacion_seleccion_ideas'], 2);
        $data_evaluation[323] = $this->getIdOption($resul['bitacora_ideas'], 2);
        $data_evaluation[324] = $this->getIdOption($resul['validacion_conceptos_negocio'], 2);
        $data_evaluation[325] = $this->getIdOption($resul['sistema_reconocimiento'], 2);
        $data_evaluation[326] = $this->getIdOption($resul['inversion_financiera_innovacion'], 2);
        $data_evaluation[327] = $this->getIdOption($resul['gestion_proyetos_innovacion'], 2);
        $data_evaluation[328] = $this->getIdOption($resul['innovacion_producto_servicio'], 2);
        $data_evaluation[329] = $this->getIdOption($resul['innovacion_procesos'], 2);
        $data_evaluation[330] = $this->getIdOption($resul['innovacion_marketing'], 2);
        $data_evaluation[331] = $this->getIdOption($resul['capacidad_innovacion'], 2);
        $data_evaluation[332] = $this->getIdOption($resul['medicion_estrategia_innovacion'], 2);
        $data_evaluation[333] = $this->getIdOption($resul['compromiso_innovacion'], 2);
        $data_evaluation[334] = $this->getIdOption($resul['responsabilidad_gestion_innovacion'], 2);
        $data_evaluation[335] = $this->getIdOption($resul['propiedad_intelectual_innovacion'], 2);
        $data_evaluation[336] = $this->getIdOption($resul['vigilancia_entorno'], 2);
        $data_evaluation[337] = $this->getIdOption($resul['proceso_innovacion_clientes'], 2);
        $data_evaluation[338] = $this->getIdOption($resul['proceso_innovacion_proveedores'], 2);
        $data_evaluation[339] = $this->getIdOption($resul['proceso_innovacion_univ_inst'], 2);
        $data_evaluation[340] = $this->getIdOption($resul['proceso_innovacion_aliados'], 2);
        $data_evaluation[341] = $this->getIdOption($resul['categoria_innovacion'], 2);
        $data_evaluation['comentario'] = trim($resul['observacion']) ? trim($resul['observacion']) : 'Sin Registro';

        /* if (is_null($data_evaluation[262])) {
            $data_evaluation[262] = 746; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con estado_rues" . "\n");
        }

        if (is_null($data_evaluation[263])) {
            $data_evaluation[263] = 747; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con habilitacion_mipyme" . "\n");

        }

        if (is_null($data_evaluation[264])) {
            $data_evaluation[264] = 748; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con etapa_proyecto" . "\n");
        }

        if (is_null($data_evaluation[265])) {
            $data_evaluation[265] = 749; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con continuidad" . "\n");
        }

        if (is_null($data_evaluation[266])) {
            $data_evaluation[266] = 750; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con foco_paed" . "\n");
        }

        if (is_null($data_evaluation[267])) {
            $data_evaluation[267] = 751; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con inscripcion" . "\n");
        }

        if (is_null($data_evaluation[268])) {
            $data_evaluation[268] = 752; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_1" . "\n");
        }

        if (is_null($data_evaluation[269])) {
            $data_evaluation[269] = 753; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_1" . "\n");
        }

        if (is_null($data_evaluation[270])) {
            $data_evaluation[270] = 754; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_1" . "\n");
        }

        if (is_null($data_evaluation[271])) {
            $data_evaluation[271] = 755; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_2" . "\n");
        }

        if (is_null($data_evaluation[272])) {
            $data_evaluation[272] = 756; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_2" . "\n");
        }

        if (is_null($data_evaluation[273])) {
            $data_evaluation[273] = 757; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_2" . "\n");
        }

        if (is_null($data_evaluation[274])) {
            $data_evaluation[274] = 758; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_3" . "\n");
        }

        if (is_null($data_evaluation[275])) {
            $data_evaluation[275] = 759; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_3" . "\n");
        }

        if (is_null($data_evaluation[276])) {
            $data_evaluation[276] = 760; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_3" . "\n");
        }

        if (is_null($data_evaluation[277])) {
            $data_evaluation[277] = 761; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_4" . "\n");
        }

        if (is_null($data_evaluation[278])) {
            $data_evaluation[278] = 762; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_4" . "\n");
        }

        if (is_null($data_evaluation[279])) {
            $data_evaluation[279] = 763; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_4" . "\n");
        }

        if (is_null($data_evaluation[280])) {
            $data_evaluation[280] = 764; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_5" . "\n");
        }

        if (is_null($data_evaluation[281])) {
            $data_evaluation[281] = 765; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_5" . "\n");
        }

        if (is_null($data_evaluation[282])) {
            $data_evaluation[282] = 766; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_5" . "\n");
        }

        if (is_null($data_evaluation[283])) {
            $data_evaluation[283] = 767; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_6" . "\n");
        }

        if (is_null($data_evaluation[284])) {
            $data_evaluation[284] = 768; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_6" . "\n");
        }

        if (is_null($data_evaluation[285])) {
            $data_evaluation[285] = 769; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_6" . "\n");
        }

        if (is_null($data_evaluation[286])) {
            $data_evaluation[286] = 770; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_7" . "\n");
        }

        if (is_null($data_evaluation[287])) {
            $data_evaluation[287] = 771; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_7" . "\n");
        }

        if (is_null($data_evaluation[288])) {
            $data_evaluation[288] = 772; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_7" . "\n");
        }

        if (is_null($data_evaluation[289])) {
            $data_evaluation[289] = 773; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_8" . "\n");
        }

        if (is_null($data_evaluation[290])) {
            $data_evaluation[290] = 774; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_8" . "\n");
        }

        if (is_null($data_evaluation[291])) {
            $data_evaluation[291] = 775; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_8" . "\n");
        }

        if (is_null($data_evaluation[292])) {
            $data_evaluation[292] = 776; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_9" . "\n");
        }

        if (is_null($data_evaluation[293])) {
            $data_evaluation[293] = 777; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_9" . "\n");
        }

        if (is_null($data_evaluation[294])) {
            $data_evaluation[294] = 778; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_9" . "\n");
        }

        if (is_null($data_evaluation[295])) {
            $data_evaluation[295] = 779; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_10" . "\n");
        }

        if (is_null($data_evaluation[296])) {
            $data_evaluation[296] = 780; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_10" . "\n");
        }

        if (is_null($data_evaluation[297])) {
            $data_evaluation[297] = 781; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_10" . "\n");
        }

        if (is_null($data_evaluation[298])) {
            $data_evaluation[298] = 782; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con entrenamiento_especializado_empresa" . "\n");
        }

        if (is_null($data_evaluation[299])) {
            $data_evaluation[299] = 783; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_empresa" . "\n");
        }

        if (is_null($data_evaluation[300])) {
            $data_evaluation[300] = 784; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_proyecto_empresa" . "\n");
        }

        if (is_null($data_evaluation[301])) {
            $data_evaluation[301] = 785; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con diagnostico_innovacion" . "\n");
        }

        if (is_null($data_evaluation[302])) {
            $data_evaluation[302] = 786; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con puntaje" . "\n");
        }

        if (is_null($data_evaluation[303])) {
            $data_evaluation[303] = 788; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con concepto_evaluador" . "\n");
        }

        if (is_null($data_evaluation[304])) {
            $data_evaluation[304] = 789; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con ejecucion_vaucher" . "\n");
        }

        if (is_null($data_evaluation[305])) {
            $data_evaluation[305] = 795; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_11" . "\n");
        }

        if (is_null($data_evaluation[306])) {
            $data_evaluation[306] = 798; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_11" . "\n");
        }

        if (is_null($data_evaluation[307])) {
            $data_evaluation[307] = 801; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_11" . "\n");
        }
        if (is_null($data_evaluation[308])) {
            $data_evaluation[308] = 807; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con cohorte_postulante_12" . "\n");
        }

        if (is_null($data_evaluation[309])) {
            $data_evaluation[309] = 810; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_etrenamiento_12" . "\n");
        }

        if (is_null($data_evaluation[310])) {
            $data_evaluation[310] = 813; //Sin Registro
            array_push($history_evaluation, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con aprobacion_talleres_12" . "\n");
        } */

        $this->LogValidateResponsesEval .= implode($history_evaluation);

        Storage::disk('local')->put("LogSiinova/LoadUserEvaluation.txt", $this->LogValidateResponsesEval);

        Log::info("Finaliza la validacion de datos de la evaluación...");

        if (count($history_evaluation) > 0) {
            Log::warning("Hay datos homologados por \"Sin Registro\" (evaluación)...");
            return [ true, $data_evaluation ];
        }
        Log::info("No se han homologado datos (evaluación)...");
        return [ true, $data_evaluation ];
    }
    /**
     * Obtiene la id concatenada a la opción de respuesta según la cantidad de "-" en la opción.
     * @access private
     * @param string&int $str_id, $count
     * @return int|null $str_id[0], null
     */
    private function getIdOption($str_id, int $count)
    {
        if (strlen($str_id) < 1) return null;

        $str_id = explode('-', trim($str_id));
        if (count($str_id) == $count) {
            return (int) $str_id[0];
        }
        return null;
    }
    /**
     * Obtiene la id concatenada a las opciones de respuesta ajuntas en .xlsx
     * @access private
     * @param string $str_id
     * @return array|null $str_id|null
     */
    private function getOption(string $str_id)
    {
        if (strlen($str_id) < 1) return null;

        $str_id = explode('-', trim($str_id));

        // return $str_id;
        return array_combine($str_id, $str_id);
    }
    /**
     * Obtiene datos del usuario (persona) con rol evaluador.
     * @access private
     * @param string $email
     * @return object $user
     */
    private static function getEmailUsuario($email) {
        return Usuario::where('correo_electronico', '=',  trim($email))->first();
    }
    /**
     * Obtiene datos del usuario (persona)
     * @access private
     * @param int $id_entity
     * @return object $user
     */
    private function getUser(int $id_entity)
    {
        $query_entity = Entidad::query();
        $query_entity->select('seg_codigo_usuario');
        $query_entity->where('codigo_usuario', $id_entity);
        $id_user = $query_entity->first();

        $query = Usuario::query();
        $query->where('usuario.codigo_usuario', '=', $id_user['seg_codigo_usuario']);
        $user = $query->first();

        return $user;
    }
    /**
     * Obtiene puntaje para el diagnóstico.
     * @access private
     * @param int $id_answer_evaluation
     * @return object|boolean $answers|false
     */
    private static function getScoring($id_answer_evaluation)
    {
        if ( !is_null($id_answer_evaluation) ) {

            $query = ResultadoEvaluacionEmprendimiento::query();
            $query->select('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion','opc_eval_pregunta.nombre_opc_eval_pregunta as respuesta', 'grup_opc_eval_pregunta.nombre_grup_opc_eval_pregunta',
                'opc_eval_pregunta.valor_opc_eval_pregunta as puntaje', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', 'item_evaluacion_emprendimiento.codigo_grupo_item_eval');
            $query->join('core.evaluacion_item_emprendimiento', 'evaluacion_item_emprendimiento.codigo_resultado_evaluacion', '=', 'resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion');
            $query->join('core.item_evaluacion_emprendimiento', 'item_evaluacion_emprendimiento.codigo_item_evaluacion', '=', 'evaluacion_item_emprendimiento.codigo_item_evaluacion');
            $query->join('core.opc_eval_pregunta', 'opc_eval_pregunta.codigo_opc_eval_pregunta', '=', 'evaluacion_item_emprendimiento.valor_evaluacion_item');
            $query->join('core.grup_opc_eval_pregunta', 'grup_opc_eval_pregunta.codigo_grup_opc_eval_pregunta', '=', 'item_evaluacion_emprendimiento.codigo_grup_opc_eval_pregunta');
            $query->where('resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion', $id_answer_evaluation);
            $query->whereIn('item_evaluacion_emprendimiento.codigo_grupo_item_eval', self::$id_group);
            $query->orderBy('item_evaluacion_emprendimiento.codigo_item_evaluacion','ASC');
            $answers = $query->get();

            return $answers;
        } else {
            return false;
        }
	}
    /**
     * Obtiene encabezado del pdf.
     * @access private
     * @param int  $id_institution
     * @return string $data->logo_institucion
     */
    private function getInstituionLogo($id_institution)
    {
        $query = Institucion::query();
        $query->where('codigo_institucion', $id_institution);
        $data = $query->first();

        return $data->logo_institucion;
	}
    /**
     * Obtiene datos del usuario (entidad).
     * @access private
     * @param int $id_entity
     * @return object Usuario
     */
    private static function getNameEntity(int $id_entity) {
        $query = Usuario::query();
        $query->where('usuario.codigo_usuario', $id_entity);
        $entity = $query->first();

        return $entity->nombre_usuario;
    }
    /**
     * Obtiene nombre del usuario (persona).
     * @access private
     * @param int $id_user
     * @return array $user_name
     */
    private function getNameUser(int $id_user) {
        $query = Usuario::select(DB::raw("CONCAT(usuario.nombre_usuario, ' ', persona.primer_apellido_persona, ' ', persona.segundo_apellido_persona) AS full_name"));
        $query->join('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');
        $query->where('usuario.codigo_usuario', '=', $id_user);
        $user_name = $query->first();

        return $user_name['full_name'];
    }

}
