<?php

namespace App\Console\Commands\SiinovaBolivar;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

use DB, Excel, Log, Storage, SendEmail, TuProyecto;

use App\Models\Core\ClaseEmprendimiento,
    App\Models\Core\Entidad,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Seguridad\Rol,
    App\Models\Seguridad\Usuario,
    App\Models\Param\Institucion;

use App\Console\Commands\LoadUsers\CargaUsuarios,
    App\Console\Commands\LoadEntities\CargaEntidad,
    App\Console\Commands\LoadSurvey\CargaEncuesta;

    class LoadData extends Command
    {
        /**
         * The name and signature of the console command.
         *
         * @var string
         */
        protected $signature = 'siinova:loadData';

        /**
         * The console command description.
         *
         * @var string
         */
        protected $description = 'Cargue de usuarios, entidades, formulario y eveluacion';

        protected $LogValidateResponses = '';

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
            Log::info('Iniciando Cargue Siinova ....');

            define("ID_INSTITUTION", Institucion::institution('siinova'));
            define("ID_ROL_INSTITUTION", 83);
            define("ID_ROL_ASSOCIATED", 39); // rol asociado
            define("ID_ROL_USER", 3);
            define("ID_SEX", 3); //prefiero no decir
            define("ID_CITY_BIRTH", 5136); // Otro Municipio-Otro Distrito-COL
            define("ID_ENTREPRENEURSHIP_CLASS", 63); // empresa
            define("ID_IDENTIFICATION_TYPE", 3); // nit
            define("DATE", "1900-01-01"); // fecha_nacimiento || fecha_inicio_operacion
            define("ID_STAGE", 141); // etapa = inicial
            define("ID_CATEGORY", 742); // categoria = General
            define("ID_CIIU", 99999); // ciuu = No Registra
            define("ID_SURVEY", 287); // encuesta 287
            define("ID_ANNOUNCEMENT", 648); //convocatoria 648 bolivar

            //$history keep record of actions then, send email
            $history = array();

            Excel::load('data_bolivar.xlsx', function($reader) use($history) {
                $results = $reader->get()->toArray();
                //validate data
                $this->validateData($results);

                //array log
                $log = [];
                $log['usuario']      = '';
                $log['entidad']      = '';
                $log['convocatoria'] = '';

                foreach($results as $key => $resul){
                    Log::info('Registrando...');

                    //user data
                    $data_user = [];
                    $data_user['correo_electronico']           = strtolower(trim($resul['correo_electronico'])); //user email
                    $data_user['nombre_usuario']               = ucwords(trim($resul['nombre_usuario'])); //user name
                    $data_user['primer_apellido']              = ucwords(trim($resul['primer_apellido'])); //user first lastname
                    $data_user['segundo_apellido']             = ucwords(trim($resul['segundo_apellido'])); //user second lastname
                    $data_user['sexo']                         = ID_SEX; //user sex
                    $data_user['ciudad_nacimiento']            = ID_CITY_BIRTH; //city of birth
                    $data_user['fecha_nacimiento']             = DATE; //user date birth
                    $data_user['tipo_identificacion']          = ID_IDENTIFICATION_TYPE; //user type identification
                    $data_user['movil']                        = trim($resul['celular']); //user cellphone
                    $data_user['telefono']                     = trim($resul['telefono']); //user phone
                    $data_user['numero_identificacion']        = trim($resul['nit']); //user id number
                    $data_user['id_institucion']               = ID_INSTITUTION;
                    $data_user['id_rol_institucion']           = ID_ROL_INSTITUTION;
                    $data_user['id_rol_associated']            = ID_ROL_ASSOCIATED;

                     //Allows you to identify the fields to be loaded by institution
                    $data_require = ["correo_electronico"   => true,
                                    "nombre_usuario"        => true,
                                    "primer_apellido"       => true,
                                    "segundo_apellido"      => true,
                                    "sexo"                  => true,
                                    "ciudad_nacimiento"     => true,
                                    "fecha_nacimiento"      => true,
                                    "tipo_identificacion"   => true,
                                    "numero_identificacion" => true,
                                    "movil"                 => true,
                                    "telefono"              => false,
                                    "nivel_academico"       => false,
                    ];

                    //entity data
                    $data_entity = [];
                    $data_entity['codigo_clase_empre_insti']    = ID_ENTREPRENEURSHIP_CLASS; //company
                    $data_entity['codigo_tipo_identificacion']  = ID_IDENTIFICATION_TYPE; // nit
                    $data_entity['identificacion_usuario']      = trim($resul['nit']);
                    $data_entity['nombre_usuario']              = trim($resul['razon_social']);
                    $data_entity['codigo_ciudad']               = ID_CITY_BIRTH;
                    $data_entity['fecha_nacimiento_usuario']    = DATE; //only applies to business
                    $data_entity['codigo_categoria_proyecto']   = ID_CATEGORY; //industry
                    $data_entity['codigo_etapa_proyecto']       = ID_STAGE; //stage
                    $data_entity['codigo_sector_interes']       = ID_CIIU; //ciuu
                    $data_entity['codigo_tipo_sociedad']        = $this->getIdOption(trim($resul['tipo_sociedad']), 2);
                    $data_entity['cubrimiento_entidad']         = $this->getIdOption(trim($resul['tamanio_empresa']), 2);
                    $data_entity['correo_contacto']             = trim($resul['correo_contacto']);
                    $data_entity['pagina_web_usuario']          = trim($resul['pagina_web']);
                    $data_entity['biografia_usuario']           = "No Registra Información"; //user bio
                    $data_entity['telefono_usuario']            = trim($resul['telefono']);
                    $data_entity['numero_whatsapp']             = trim($resul['celular']);;

                    $codigo_usuario = '';
                    $codigo_usuario_institucion = "";

                    DB::beginTransaction();
                    try {
                            $codigo_usuario = '';
                            $password = '';
                            $user = $this->getEmailUsuario($data_user['correo_electronico']);

                            if(!$user instanceof Usuario)
                            {

                                $user_identification = $this->getIdentificationUser($data_user['numero_identificacion']);

                                if (!$user_identification instanceof Usuario) {

                                    // Validate unique nickname
                                    $username = TuProyecto::unwantedCharacters($data_user['nombre_usuario']);
                                    $usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));

                                    $user = CargaUsuarios::store($data_user, $data_require, $usernickname);
                                    $codigo_usuario = $user->codigo_usuario;
                                    $password = $user->password;
                                    $log['usuario'] = "Se crea el usuario";

                                }else {

                                    DB::rollback();
                                    $log['usuario'] = "Usuario con codigo de identificacion : " . $data_user['numero_identificacion'] . " ya se encuentra registrado";
                                    $history[] = [
                                        'correo'        => $data_user['correo_electronico'],
                                        'usuario'       => $log['usuario'],
                                        'entidad'       => '',
                                        'convocatoria'  => ''
                                    ];
                                    continue;
                                }
                            }else{

                                //update user
                                $codigo_usuario = $user->codigo_usuario;
                                $password = str_random(8);

                                CargaUsuarios::update($data_user, $data_require, $codigo_usuario, $password);
                                $log['usuario'] = "Se actualiza el usuario";

                            }

                            //accept terms
                            CargaUsuarios::acceptTerms($user, ID_INSTITUTION);

                            //user id of new entity
                            $codigo_usuario_entidad = '';

                            //create entity
                            if (isset($codigo_usuario) && !empty($codigo_usuario)) {

                                // Validate Entity
                                $validate_entity = Usuario::join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                                ->where('identificacion_usuario', $data_entity['identificacion_usuario'])
                                ->where('tipo_usuario', Usuario::typeUser('entity'))
                                ->where('usuario_institucion.codigo_institucion', '=', ID_INSTITUTION)
                                ->first();

                                if (!$validate_entity) {
                                    $response = CargaEntidad::store($codigo_usuario, $data_entity, ID_INSTITUTION);
                                }else {
                                    $id_entity = $validate_entity->codigo_usuario;
                                    $response = CargaEntidad::update($id_entity, $data_entity);
                                }

                                Log::warning($response[1]);
                                $log['entidad'] = $response[1];

                                $codigo_usuario_entidad = $response[2];

                                if (!$response[0]) {
                                    DB::rollback();
                                    $history[] = [
                                        'correo'        => $data_user['correo_electronico'],
                                        'usuario'       => $log['usuario'],
                                        'entidad'       => $log['entidad'],
                                        'convocatoria'  => ''
                                    ];
                                    continue;
                                }
                            }

                            //validate responses convocatory for register
                            $inscription = $this->validateResponsesOfConvocatory($resul);

                            if ($inscription[0]) {

                                //upload of convocatory responses
                                $data_for_inscription = new \stdClass();
                                $data_for_inscription->codigo_usuario = $codigo_usuario_entidad;
                                $data_for_inscription->codigo_encuesta = ID_SURVEY;
                                $data_for_inscription->codigo_convocatoria = ID_ANNOUNCEMENT;
                                $data_for_inscription->codigo_institucion = ID_INSTITUTION;
                                $data_for_inscription->answers_form_convocatory = $inscription[1];

                                CargaEncuesta::store($data_for_inscription);

                                $log['convocatoria'] = 'Se inscribió a la convocatoria';
                            } else {
                                $log['convocatoria'] = 'No Se inscribió a la convocatoria por alguna respuesta';
                            }

                            // Send notification to new user
                            $data = [];
                            $data['_inst'] = ID_INSTITUTION;
                            $data['_to'] = $data_user['correo_electronico'];
                            $data['_to_name'] = ucwords(strtolower($data_user['nombre_usuario']));
                            $data['_subject'] = 'Confirmación de registro plataforma';
                            $data['_template'] = 'emails.user.restorepassword';
                            $data['_current_password'] = $password;
                            $data['_change_password']  = '/password/email';
                            SendEmail::notification($data);

                            DB::commit();

                        } catch (\Exception $e) {
                        DB::rollback();
                        Log::info('Error catch LoadData Siinova');
                        Log::error($e->getMessage());
                        die;
                        }

                        $history[] = [
                            'correo'        => $data_user['correo_electronico'],
                            'usuario'       => $log['usuario'],
                            'entidad'       => $log['entidad'],
                            'convocatoria'  => $log['convocatoria']
                        ];

                }

                // Send notification

            });
            \Log::info("Finalizo");
        }

        private static function validateData($results): void
        {
            Log::info('Validando datos...');

            $history = array();

            foreach($results as $key => $resul)
            {
                //user data
                $data_user = [];
                $data_user['correo_electronico']    = strtolower(trim($resul['correo_electronico'])); //OBLIGAROTIO
                $data_user['nombre_usuario']        = ucwords(trim($resul['nombre_usuario'])); //OBLIGAROTIO
                $data_user['primer_apellido']       = ucwords(trim($resul['primer_apellido'])); //OBLIGAROTIO
                $data_user['segundo_apellido']      = ucwords(trim($resul['segundo_apellido']));
                $data_user['numero_identificacion'] = trim($resul['nit']); ////OBLIGAROTIO
                $data_user['celular']               = trim($resul['celular']); //OBLIGAROTIO

                if (!filter_var($data_user['correo_electronico'], FILTER_VALIDATE_EMAIL)) {
                    array_push($history, "- La fila " . ($key + 2). " tiene correo incorecto" . "\n");
                }

                if (empty($data_user['nombre_usuario'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene nombre_usuario" . "\n");
                }

                if (empty($data_user['primer_apellido'])) {
                    array_push($history, "- La fila " . ($key + 2). "  no tiene primer_apellido" . "\n");
                }

                if (empty($data_user['numero_identificacion'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene numero_identificacion" . "\n");
                }

                if (empty($data_user['celular'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene celular" . "\n");
                }

                //data entity
                $data_entity = [];
                $data_entity['identificacion_usuario']     = trim($resul['nit']);
                $data_entity['nombre_usuario']             = trim($resul['razon_social']);
                $data_entity['codigo_tipo_sociedad']       =  self::getIdOption(trim($resul['tipo_sociedad']), 2);
                $data_entity['cubrimiento_entidad']        =  self::getIdOption(trim($resul['tamanio_empresa']), 2);

                if (empty($data_entity['identificacion_usuario'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene nit" . "\n");
                }

                if (empty($data_entity['nombre_usuario'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene razon_social" . "\n");
                }

                if (is_null($data_entity['codigo_tipo_sociedad'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene tipo_sociedad o el dato es incorrecto" . "\n");
                }

                if (is_null($data_entity['cubrimiento_entidad'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene tamanio_empresa o el dato es incorrecto" . "\n");
                }

            }

            $content = implode($history);

                Storage::disk('local')->put('LogSiinova/LoadData.txt', $content);
                \Log::info("Finalizó la validación de datos...");

                if (count($history) > 0) {
                    \Log::info("Hay datos incorrectos en el excel, valida el archivo Log en Storage/app/LogSiinova/LoadData.txt");
                    die;
                }
                \Log::info("No hay errrores en la validacion...");
                return;
        }

        private function validateResponsesOfConvocatory($resul): array
        {
            Log::info('Validando datos del formulario de inscripción...');

            $name = ucwords(trim($resul['nombre_usuario']));
            $first_lastname = ucwords(trim($resul['primer_apellido']));
            $second_lastname = ucwords(trim($resul['segundo_apellido']));

            $history = array();
            // foreach($results as $key => $resul){
                //user data
                //$data_user[codigo_pregunta] = respuesta_usuario
                $data_survey = [];
                $data_survey[6319] = $name . " " . $first_lastname . " " . $second_lastname;
                $data_survey[6320] = trim($resul['direccion']);
                $data_survey[6321] = trim($resul['celular']);
                $data_survey[6322] = $this->getIdOption($resul['red_social'], 2);
                $data_survey[6323] = trim($resul['usuario_red_social']);
                $data_survey[6324] = $this->getIdOption($resul['zodes_municipio'], 3);
                //6325 pregunta integrantes 1-4
                //13730 integrante 1 columna
                //13727 nombre fila
                $data_survey[6325][13730][13727] = trim($resul['nombre_integrante_1']);
                $data_survey[6325][13730][13728] = trim($resul['telefono_integrante_1']);
                $data_survey[6325][13730][13729] = trim($resul['correo_integrante_1']);
                $data_survey[6325][13731][13727] = trim($resul['nombre_integrante_2']);
                $data_survey[6325][13731][13728] = trim($resul['telefono_integrante_2']);
                $data_survey[6325][13731][13729] = trim($resul['correo_integrante_2']);
                $data_survey[6325][13732][13727] = trim($resul['nombre_integrante_3']);
                $data_survey[6325][13732][13728] = trim($resul['telefono_integrante_3']);
                $data_survey[6325][13732][13729] = trim($resul['correo_integrante_3']);
                $data_survey[6325][13733][13727] = trim($resul['nombre_integrante_4']);
                $data_survey[6325][13733][13728] = trim($resul['telefono_integrante_4']);
                $data_survey[6325][13733][13729] = trim($resul['correo_integrante_4']);
                $data_survey[6326][13737][13734] = trim($resul['nombre_integrante_5']);
                $data_survey[6326][13737][13735] = trim($resul['telefono_integrante_5']);
                $data_survey[6326][13737][13736] = trim($resul['correo_integrante_5']);
                $data_survey[6326][13738][13734] = trim($resul['nombre_integrante_6']);
                $data_survey[6326][13738][13735] = trim($resul['telefono_integrante_6']);
                $data_survey[6326][13738][13736] = trim($resul['correo_integrante_6']);
                $data_survey[6326][13739][13734] = trim($resul['nombre_integrante_7']);
                $data_survey[6326][13739][13735] = trim($resul['telefono_integrante_7']);
                $data_survey[6326][13739][13736] = trim($resul['correo_integrante_7']);
                $data_survey[6326][13740][13734] = trim($resul['nombre_integrante_8']);
                $data_survey[6326][13740][13735] = trim($resul['telefono_integrante_8']);
                $data_survey[6326][13740][13736] = trim($resul['correo_integrante_8']);
                $data_survey[6327][13744][13741] = trim($resul['nombre_integrante_9']);
                $data_survey[6327][13744][13742] = trim($resul['telefono_integrante_9']);
                $data_survey[6327][13744][13743] = trim($resul['correo_integrante_9']);
                $data_survey[6327][13745][13741] = trim($resul['nombre_integrante_10']);
                $data_survey[6327][13745][13742] = trim($resul['telefono_integrante_10']);
                $data_survey[6327][13745][13743] = trim($resul['correo_integrante_10']);
                //$data_survey[6327][13745][13741] = trim($resul['nombre_integrante_11']);
                //$data_survey[6327][13745][13742] = trim($resul['telefono_integrante_11']);
                //$data_survey[6327][13745][13743] = trim($resul['correo_integrante_11']);
                //$data_survey[6327][13745][13741] = trim($resul['nombre_integrante_12']);
                //$data_survey[6327][13745][13742] = trim($resul['telefono_integrante_12']);
                //$data_survey[6327][13745][13743] = trim($resul['correo_integrante_12']);

                if (empty($data_survey[6320])) {
                    Log::info("6320");
                    array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con dirección" . "\n");
                }
 
                if (empty($data_survey[6321])) {
                    Log::info("6321");
                    array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono" . "\n");
                }
 
                if (is_null($data_survey[6322])) {
                    //$data_survey[6323] = "No Registra";
                    array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con red social" . "\n");
                } elseif ($data_survey[6322] == 13680) {
 
                    if (empty($data_survey[6323])) {
                        array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con usuario red social" . "\n");
                    }
                }
 
                if (is_null($data_survey[6324])) {
                    array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con zodes-municipio" . "\n");
                }
 
 
                if (empty($data_survey[6325][13730][13727])) {
                    $data_survey[6325][13730][13727] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 1" . "\n");
                }
 
                if (empty($data_survey[6325][13730][13728])) {
                    $data_survey[6325][13730][13728] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 1" . "\n");
                }
 
                if (empty($data_survey[6325][13730][13729])) {
                    $data_survey[6325][13730][13729] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 1" . "\n");
                }
 
                if (empty($data_survey[6325][13731][13727])) {
                    $data_survey[6325][13731][13727] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 2" . "\n");
                }
 
                if (empty($data_survey[6325][13731][13728])) {
                    $data_survey[6325][13731][13728] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 2" . "\n");
                }
 
                if (empty($data_survey[6325][13731][13729])) {
                    $data_survey[6325][13731][13729] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 2" . "\n");
                }
 
                if (empty($data_survey[6325][13732][13727])) {
                    $data_survey[6325][13732][13727] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 3" . "\n");
                }
 
 
                if (empty($data_survey[6325][13732][13728])) {
                    $data_survey[6325][13732][13728] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 3" . "\n");
                }
 
                if (empty($data_survey[6325][13732][13729])) {
                    $data_survey[6325][13732][13729] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 3" . "\n");
                }
 
 
                if (empty($data_survey[6325][13733][13727])) {
                    $data_survey[6325][13733][13727] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 4" . "\n");
                }
 
 
                if (empty($data_survey[6325][13733][13728])) {
                    $data_survey[6325][13733][13728] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 4" . "\n");
                }
 
 
                if (empty($data_survey[6325][13733][13729])) {
                    $data_survey[6325][13733][13729] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 4" . "\n");
                }
 
 
                if (empty($data_survey[6326][13737][13734])) {
                    $data_survey[6326][13737][13734] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 5" . "\n");
                }
 
 
                if (empty($data_survey[6326][13737][13735])) {
                    $data_survey[6326][13737][13735] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 5" . "\n");
                }
 
 
                if (empty($data_survey[6326][13737][13736])) {
                    $data_survey[6326][13737][13736] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 5" . "\n");
                }
 
 
                if (empty($data_survey[6326][13738][13734])) {
                    $data_survey[6326][13738][13734] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 6" . "\n");
                }
 
 
                if (empty($data_survey[6326][13738][13735])) {
                    $data_survey[6326][13738][13735] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 6" . "\n");
                }
 
 
                if (empty($data_survey[6326][13738][13736])) {
                    $data_survey[6326][13738][13736] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 6" . "\n");
                }
 
 
                if (empty($data_survey[6326][13739][13734])) {
                    $data_survey[6326][13739][13734] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 7" . "\n");
                }
 
 
                if (empty($data_survey[6326][13739][13735])) {
                    $data_survey[6326][13739][13735] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 7" . "\n");
                }
 
 
                if (empty($data_survey[6326][13739][13736])) {
                    $data_survey[6326][13739][13736] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 7" . "\n");
                }
 
 
                if (empty($data_survey[6326][13740][13734])) {
                    $data_survey[6326][13740][13734] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 8" . "\n");
                }
 
 
                if (empty($data_survey[6326][13740][13735])) {
                    $data_survey[6326][13740][13735] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 8" . "\n");
                }
 
 
                if (empty($data_survey[6326][13740][13736])) {
                    $data_survey[6326][13740][13736] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 8" . "\n");
                }
 
 
                if (empty($data_survey[6327][13744][13741])) {
                    $data_survey[6327][13744][13741] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 9" . "\n");
                }
 
 
                if (empty($data_survey[6327][13744][13742])) {
                    $data_survey[6327][13744][13742] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 9" . "\n");
                }
 
 
                if (empty($data_survey[6327][13744][13743])) {
                    $data_survey[6327][13744][13743] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 9" . "\n");
                }
 
 
                if (empty($data_survey[6327][13745][13741])) {
                    $data_survey[6327][13745][13741] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con nombre en integrante 10" . "\n");
                }
 
 
                if (empty($data_survey[6327][13745][13742])) {
                    $data_survey[6327][13745][13742] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con telefono en integrante 10" . "\n");
                }
 
 
                if (empty($data_survey[6327][13745][13743])) {
                    $data_survey[6327][13745][13743] = 'No Registra';
                    //array_push($history, "- La fila con correo " . ($resul['correo_electronico']). " no cuenta con correo en integrante 10" . "\n");
                }
 
                $this->LogValidateResponses .= implode($history);

                Storage::disk('local')->put("LogSiinova/LoarUserResponses.txt", $this->LogValidateResponses);

                \Log::info("Finaliza la validacion de datos formulario de convocatoria...");

                if (count($history) > 0) {
                    \Log::info("Hay datos erroneas en plantilla excel...");
                    return [ false, $data_survey ];
                }
                \Log::info("No hay errrores en la validacion de datos formulario de convocatoria...");
                return [ true, $data_survey ];
            // }
        }

        //get id from option
        private static function getIdOption($str_id, int $count)
        {
            if (strlen($str_id) < 1) return null;

            $str_id = explode('-', trim($str_id));
            if (count($str_id) == $count) {
                return (int) $str_id[0];
            }
            return null;
        }

        private static function getEmailUsuario($email) {
            return Usuario::where('correo_electronico', '=',  trim($email))->first();
        }

        private static function getIdentificationUser($identification)
        {
            $query = Usuario::query();
            $query->select();
            $query->join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
            $query->where('usuario_institucion.codigo_institucion', '=', ID_INSTITUTION);
            $query->where('usuario.identificacion_usuario', '=', $identification);
            $data = $query->first();
            return $data;
        }

        public static function getusuarioInstitucion($id_user, $id_institution)
        {
            return UsuarioInstitucion::where('codigo_usuario', '=', $id_user)
                                        ->where('codigo_institucion', '=', $id_institution)
                                        ->first();
        }
    }
