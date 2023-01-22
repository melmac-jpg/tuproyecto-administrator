<?php

namespace App\Console\Commands\SiinovaBolivar;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

use Log, Lang, Storage, Excel, DB, SendEmail, Hash, TuProyecto, DateTime, Config;

use App\Models\Seguridad\Usuario,
    App\Models\Seguridad\Rol,
    App\Models\Seguridad\RolUsuario,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Core\Persona,
    App\Models\Param\Institucion,
    App\Models\Core\Estado,
    App\Models\Core\ClaseEmprendimientoInstitucion,
    App\Models\Core\ClaseEmprendimiento,
    App\Models\Core\Entidad,
    App\Models\Core\DatoEntidad,
    App\Models\Core\PrivacidadContenido,
    App\Models\Core\ProfesionPersona,
    App\Models\Core\OcupacionPersona,
    App\Console\Commands\LoadUsers\CargaUsuarios;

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
            define("ID_ROL_ASSOCIATED", 39);
            define("ID_ROL_USER", 3);
            //define("CODIGO_ENCUESTA", 249);
            //define("CODIGO_CONVOCATORIA", 634);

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
                    $data_user['correo_electronico']    = strtolower(trim($resul['correo_electronico'])); //user email
                    $data_user['nombre_usuario']        = ucwords(trim($resul['nombre_usuario'])); //user name
                    $data_user['primer_apellido']       = ucwords(trim($resul['primer_apellido'])); //user first lastname
                    $data_user['segundo_apellido']      = ucwords(trim($resul['segundo_apellido'])); //user second lastname
                    $data_user['sexo']                  = $this->getIdOption(trim($resul['sexo']), 2); //user sex
                    $data_user['ciudad_nacimiento']     = $this->getIdOption(trim($resul['ciudad_nacimiento']), 4); //city of birth
                    $data_user['fecha_nacimiendo']      = substr(trim($resul['fecha_nacimiento']),0,10); //user date birth
                    $data_user['tipo_identificacion']   = $this->getIdOption(trim($resul['tipo_identificacion']), 2); //user type identification
                    $data_user['numero_identificacion'] = trim($resul['numero_identificacion']); //user id number
                    $data_user['movil']                 = trim($resul['celular']); //user cellphone
                    $data_user['id_institucion']        = ID_INSTITUTION;
                    $data_user['id_rol_institucion']    = ID_ROL_INSTITUTION;
                    $data_user['id_rol_associated']     = ID_ROL_ASSOCIATED;

                    //entity data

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

                                //Allows you to identify the fields to be loaded by institution
                                $data_require = ["correo_electronico" => true,
                                                "nombre_usuario" => true,
                                                "primer_apellido" => true,
                                                "segundo_apellido" => true,
                                                "sexo" => true,
                                                "ciudad_nacimiento" => true,
                                                "fecha_nacimiento" => true,
                                                "tipo_identificacion" => true,
                                                "numero_identificacion" => true,
                                                "celular" => true,
                                                "telefono" => false,
                                                "nivel_academico" => false,
                                ];

                                    $user = CargaUsuarios::store($data_user, $data_require);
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

                                if($data_user['tipo_identificacion'] != "")
                                    $user->tipo_identificacion_usuario = $data_user['tipo_identificacion'];
                                if($data_user['movil'] != "")
                                    $user->movil_usuario = $data_user['movil'];
                                if($data_user['numero_identificacion'] != "")
                                    $user->identificacion_usuario = $data_user['numero_identificacion'];
                                if($data_user['ciudad_nacimiento'] != "")
                                    $user->codigo_ciudad = $data_user['ciudad_nacimiento'];

                                $password = str_random(8);
                                $user->password = Hash::make($password);
                                $user->save();

                                $user_institution = $this->getusuarioInstitucion($codigo_usuario, ID_INSTITUTION);
                                if(!$user_institution instanceof UsuarioInstitucion){
                                    $user_identification = $this->getIdentificationUser($data_user['numero_identificacion']);
                                    if (!$user_identification instanceof Usuario) {
                                        $n_user_institution = new UsuarioInstitucion;
                                        $n_user_institution->codigo_usuario = $codigo_usuario;
                                        $n_user_institution->codigo_institucion = ID_INSTITUTION;
                                        $n_user_institution->codigo_estado = Estado::getState('active');
                                        $n_user_institution->codigo_rol = ID_ROL_USER;
                                        $n_user_institution->fecha_registro_usuario = date('Y-m-d');
                                        $n_user_institution->hora_registro_usuario = date('H:m:i');
                                        $n_user_institution->save();
                                        $id_user_institution = $n_user_institution->codigo_usuario_institucion;

                                        $user_rol = RolUsuario::where('codigo_institucion', ID_INSTITUTION)
                                                                    ->where('role_id', ID_ROL_INSTITUTION)
                                                                    ->where('user_id', $codigo_usuario)
                                                                    ->first();
                                        if(!$user_rol instanceof RolUsuario) {
                                            $user_rol = new RolUsuario;
                                            $user_rol->role_id = ID_ROL_INSTITUTION;
                                            $user_rol->user_id = $codigo_usuario;
                                            $user_rol->codigo_institucion = ID_INSTITUTION;
                                            $user_rol->save();
                                        }

                                        $user_rol_associated = RolUsuario::where('codigo_institucion', ID_INSTITUTION)
                                                                            ->where('role_id', ID_ROL_ASSOCIATED)
                                                                            ->where('user_id', $codigo_usuario)
                                                                            ->first();
                                        if(!$user_rol_associated instanceof RolUsuario) {
                                            $user_rol_associated = new RolUsuario;
                                            $user_rol_associated->role_id = ID_ROL_ASSOCIATED;
                                            $user_rol_associated->user_id = $codigo_usuario;
                                            $user_rol_associated->codigo_institucion = ID_INSTITUTION;
                                            $user_rol_associated->save();
                                        }

                                        $log['usuario'] = "Se actualiza el usuario";

                                    } else {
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
                                } else {
                                    $id_user_institution = $user_institution->codigo_usuario_institucion;
                                    $log['usuario'] = 'Usuario ya existe';
                                    DB::rollback();
                                    $history[] = [
                                        'correo'        => $data_user['correo_electronico'],
                                        'usuario'       => $log['usuario'],
                                        'entidad'       => '',
                                        'convocatoria'  => ''
                                    ];
                                    continue;
                                }
                            }

                            //accept terms
                            CargaUsuarios::acceptTerms($user, ID_INSTITUTION);

                            //codigo usuario of new entity
                            $codigo_usuario_entidad = '';
                            //create entity
                            if (isset($codigo_usuario) && !empty($codigo_usuario)) {
                                $response = $this->createEntity($codigo_usuario, $data_entity, ID_INSTITUTION);
                                // array_push($history, $response[1] . "\n");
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

        private function validateData($results): void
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
                $user_sex                           = trim($resul['sexo']); //OBLIGAROTIO
                $data_user['sexo']                  = $this->getIdOption($user_sex, 2);
                $user_city_birth                    = trim($resul['ciudad_nacimiento']); //OBLIGAROTIO
                $data_user['ciudad_nacimiento']     = $this->getIdOption($user_city_birth, 4);
                $data_user['fecha_nacimiento']      = substr(trim($resul['fecha_nacimiento']),0,10);
                $user_identification_type           = trim($resul['tipo_identificacion']);//OBLIGAROTIO
                $data_user['tipo_identificacion']   = $this->getIdOption($user_identification_type, 2);
                $data_user['numero_identificacion'] = trim($resul['numero_identificacion']); ////OBLIGAROTIO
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

                if (is_null($data_user['sexo'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene sexo o el dato es incorrecto" . "\n");
                }

                if (is_null($data_user['ciudad_nacimiento'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene ciudad_nacimiento o el dato es incorrecta" . "\n");
                }

                if (!$this->validateDate($data_user['fecha_nacimiento'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene fecha_nacimiento o el dato es incorrecta" . "\n");
                }

                if (is_null($data_user['tipo_identificacion'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene tipo_identificacion o el dato es incorrecto" . "\n");
                }

                if (empty($data_user['numero_identificacion'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene numero_identificacion" . "\n");
                }

                if (empty($data_user['celular'])) {
                    array_push($history, "- La fila " . ($key + 2). " no tiene celular" . "\n");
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

        //get id from option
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
         * get ID's from option
         * @param $str_id is a string
         * @return array or null
         */
        private function getOption($str_id)
        {
            if (strlen($str_id) < 1) return null;

            $str_id = explode('-', trim($str_id));

            // return $str_id;
            return array_combine($str_id, $str_id);
        }

         //get date of birth
        private function getDateBirth($date)
        {
            if($date!= ""){
                $items = explode("-", $date);
                if(count($items)==3){
                    if(!checkdate($items[1], $items[2], $items[0])){
                        $date = null;
                    }
                }else{
                    $date = null;
                }
                return $date;
            }
        }

        private function getEmailUsuario($email) {
            return Usuario::where('correo_electronico', '=',  trim($email))->first();
        }

        private function getIdentificationUser($identification)
        {
            $query = Usuario::query();
            $query->select();
            $query->join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
            $query->where('usuario_institucion.codigo_institucion', '=', ID_INSTITUTION);
            $query->where('usuario.identificacion_usuario', '=', $identification);
            $data = $query->first();
            return $data;
        }

        private function getusuarioInstitucion($id_user, $id_institution)
        {
            return UsuarioInstitucion::where('codigo_usuario', '=', $id_user)
                                        ->where('codigo_institucion', '=', $id_institution)
                                        ->first();
        }

        private function validateDate($date, $format = 'Y-m-d')
        {
            $d = DateTime::createFromFormat($format, $date);
            return $d && $d->format($format) == $date;
        }

        private function createEntity($codigo_usuario, $data, $codigo_institucion)
        {
            //User
            $user = new Usuario;
            $user->codigo_estado = Estado::getState('active');
            $user->nombre_usuario = $data['nombre_usuario'];
            $user->biografia_usuario = $data['biografia_usuario'];
            $user->codigo_ciudad = $data['codigo_ciudad'];
            $user->tipo_usuario = Usuario::typeUser('entity');
            $user->imagen_usuario = Config::get('tuproyecto.no_image');
            $username = TuProyecto::unwantedCharacters($data['nombre_usuario']);
            // Validate unique nickname
            $usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
            $user->nickname_usuario = $usernickname;
            if($data['identificacion_usuario'] != ''){
                // Valid User
                $userValid = Usuario::join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                    ->where('identificacion_usuario', $data['identificacion_usuario'])
                    ->where('tipo_usuario', Usuario::typeUser('entity'))
                    ->where('usuario_institucion.codigo_institucion', '=', $codigo_institucion)
                    ->first();
    
                if($userValid instanceof Usuario) {
    
                    Log::info(sprintf('%s:%s', 'LoadUser rutan:store', 'Ya existe una empresa con esa identificacion'));
                    $message = "Ya existe una entidad con esa identificación: {$data['identificacion_usuario']}";
    
                    //retorna bool para validar si se crea usuario
                    //retorna el mensaje
                    //retorna null para que no dé error al intentar recuperar 3er elemento del array
                    return [false, $message, null];
                }
    
                $user->identificacion_usuario = $data['identificacion_usuario'];
            }
    
            if($data['pagina_web_usuario'] != '' ){
                $user->pagina_web_usuario = $data['pagina_web_usuario'];
            }
    
            if($data['facebook_usuario'] != '' ){
                $user->facebook_usuario = $data['facebook_usuario'];
            }
    
            if($data['twitter_usuario'] != '' ){
                $user->twitter_usuario = $data['twitter_usuario'];
            }
    
            if($data['linkedin_usuario'] != '' ){
                $user->linkedin_usuario = $data['linkedin_usuario'];
            }
    
            if($data['instagram_usuario'] != '' ){
                $user->instagram_usuario = $data['instagram_usuario'];
            }
    
            if($data['telefono_usuario'] != '' ){
                $user->telefono_usuario = $data['telefono_usuario'];
            }
    
            if($data['numero_whatsapp'] != '' ){
                $user->numero_whatsapp = $data['numero_whatsapp'];
            }
    
            if($data['fecha_nacimiento_usuario'] && preg_replace("/[^a-zA-Z0-9]/", "", $data['fecha_nacimiento_usuario']) != '' ){
                $user->fecha_nacimiento_usuario = $data['fecha_nacimiento_usuario'];
            }
    
            $user->save();
    
            //user Institution
            $userInstitution = new UsuarioInstitucion;
            $userInstitution->codigo_usuario = $user->codigo_usuario;
            $userInstitution->codigo_institucion = $codigo_institucion;
            $userInstitution->codigo_estado = Estado::getState('active');
            $userInstitution->fecha_registro_usuario = date('Y-m-d');
            $userInstitution->hora_registro_usuario = date('H:i:s');
            $userInstitution->codigo_rol = Rol::getRoleId('user');
            $userInstitution->save();
    
            // Entity
            $entity = new Entidad;
            $entity->fill($data);
            $entity->codigo_usuario = $user->codigo_usuario;
            $entity->seg_codigo_usuario = $codigo_usuario;
            $entity->codigo_clase_empre_insti = $data['codigo_clase_empre_insti'];
            $entity->codigo_tipo_identificacion = $data['codigo_tipo_identificacion'];
    
            if ( $data['correo_contacto'] != '' ) {
                $entity->correo_contacto_entidad = $data['correo_contacto'];
            }
    
            $entity->save();
    
            //Data Entity
            $dataEntity = new DatoEntidad;
            $dataEntity->codigo_usuario_institucion = $userInstitution->codigo_usuario_institucion;
            $dataEntity->codigo_privacidad_contenido = PrivacidadContenido::getPrivacy('public');
            $dataEntity->codigo_estado = Estado::getState('active');
            if($data['codigo_categoria_proyecto'] != 0){
                $dataEntity->codigo_categoria_proyecto = $data['codigo_categoria_proyecto'];
            }
    
            $classEntrepreneurship = ClaseEmprendimientoInstitucion::find($entity->codigo_clase_empre_insti);
            if(!$classEntrepreneurship instanceof ClaseEmprendimientoInstitucion) {
                Log::info('No se encuentra ClaseEmprendimientoInstitucion');
                die;
            }
    
            switch ($classEntrepreneurship->codigo_clase_emprendimiento) {
                case ClaseEmprendimiento::getClass('project'):
                    if($data['codigo_etapa_proyecto'] != ''){
                        $dataEntity->codigo_etapa_proyecto = $data['codigo_etapa_proyecto'];
                    }
                break;
    
                case ClaseEmprendimiento::getClass('enterprise'):
                    if($data['codigo_etapa_proyecto']){
                        $dataEntity->codigo_etapa_proyecto = $data['codigo_etapa_proyecto'];
                    }
                break;
            }
    
            $dataEntity->save();
            $message = "Se creó la entidad: " . $data['nombre_usuario'];
    
            //retorna bool para validar si se crea usuario
            //retorna el mensaje
            //retorna codigo_usuario de la entidad creada
            return [true, $message, $user->codigo_usuario];
        }
    }
