<?php

namespace App\Console\Commands\Rutan;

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
    App\Models\Param\TerminosCondiciones,
    App\Models\Seguridad\AceptacionTerminos;

class LoadUsers extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'rutan:loadusersEntities';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Cargue de usuarios y entidades de RutaN';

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
        Log::info('leyendo');
        //constants
        define("ID_INSTITUTION", Institucion::institution('rutan'));
        define("STATUS", 8);
        define("ID_ROL_INSTITUTION", 77);
        define("ID_ROL_ASSOCIATED", 39);
        define("ID_ROL_USER", 3);

        $history = array();
        Excel::load('users_entity_rutan.xlsx', function($reader) use($history) {
            $results = $reader->get()->toArray();
            //Valicación de datos
            $this->validateData($results);

            foreach($results as $key => $resul){
                Log::info('registro');
                //user data
                $user_email = strtolower(trim($resul['correo_electronico'])); //user email
                $user_name = trim($resul['nombre_usuario']); //user name
                $user_first_lastname = trim($resul['primer_apellido']); //user first lastname
                $user_second_lastname = trim($resul['segundo_apellido']); //user second lastname
                $user_sex = trim($resul['sexo']);
                $id_sex = $this->getIdOption($user_sex, 2); //user sex
                $user_city_birth = trim($resul['ciudad_nacimiento']);
                $id_city_birth =  $this->getIdOption($user_city_birth, 4); //city of birth
                //$date_birth = substr(trim($resul['fecha_de_nacimiento']),0,10);
                //$user_date_birth =  $this->getDateBirth($date_birth); //user date birth
                $user_date_birth =  substr(trim($resul['fecha_de_nacimiento']),0,10); //user date birth
                $user_identification_type = trim($resul['tipo_identificacion']);
                $id_user_identification_type =  $this->getIdOption($user_identification_type, 2); //user type identification
                $user_id_number = trim($resul['numero_identificacion']); //user id number
                $user_cellphone = trim($resul['celular']); //user cellphone
                $user_phone = trim($resul['telefono']); //user phone
                $user_academic_level = trim($resul['nivel_academico']);
                $id_user_academic_level =   $this->getIdOption($user_academic_level, 2);//user id academic level

                //datos entidad
                $data_entity = [];
                $data_entity['codigo_clase_empre_insti'] = $this->getIdOption(trim($resul['tipo_entidad']), 2); //empresa o proyecto
                $data_entity['codigo_tipo_identificacion'] = $this->getIdOption(trim($resul['tipo_identificacion_entidad']), 2);
                $data_entity['identificacion_usuario'] = trim($resul['numero_iden_entidad']);
                $data_entity['nombre_usuario'] = trim($resul['nombre_entidad']);
                $data_entity['codigo_ciudad'] = $this->getIdOption(trim($resul['ciudad_entidad']), 4);
                $data_entity['fecha_nacimiento_usuario'] = trim($resul['fecha_inicio_operacion']); //solo empresa
                $data_entity['codigo_categoria_proyecto'] = $this->getIdOption(trim($resul['macro_micro_sector']), 3); //empresa y proyecto
                $data_entity['codigo_etapa_proyecto'] =  $this->getIdOption(trim($resul['tipo_empresa']), 2);
                $data_entity['codigo_sector_interes'] =  $this->getIdOption(trim($resul['acti_economica_entidad']), 2);
                $data_entity['codigo_tipo_sociedad'] =  $this->getIdOption(trim($resul['naturaleza_juridica']), 2);
                $data_entity['cubrimiento_entidad'] =  $this->getIdOption(trim($resul['tamanio_empresa']), 2);
                $data_entity['correo_contacto'] = trim($resul['correo_entidad']);
                $data_entity['biografia_usuario'] = trim($resul['descripcion_entidad']); //biografia usuario
                $data_entity['pagina_web_usuario'] = trim($resul['pagina_web']);
                $data_entity['facebook_usuario'] = trim($resul['facebook']);
                $data_entity['twitter_usuario'] = trim($resul['twitter']);
                $data_entity['linkedin_usuario'] = trim($resul['linkedin']);
                $data_entity['instagram_usuario'] = trim($resul['instagram']);
                $data_entity['telefono_usuario'] = trim($resul['telefono_entidad']);
                $data_entity['numero_whatsapp'] = trim($resul['celular_entidad']);

                if($user_email != ""){
                    $codigo_usuario = '';
                    $codigo_usuario_institucion = "";
                    $filter_mail = filter_var($user_email, FILTER_VALIDATE_EMAIL);

                    DB::beginTransaction();
                    try {
                        if($filter_mail){
                            $codigo_usuario = '';
                            $password = '';
                            $user = $this->getEmailUsuario($user_email);
                            if(!$user instanceof Usuario){
                                $user_identification = $this->getIdentificationUser($user_id_number);
                                if (!$user_identification instanceof Usuario) {
                                    $user = new Usuario;
                                    $user->correo_electronico = $user_email;
                                    $user->codigo_estado = Estado::getState('active');
                                    if($user_name!= "")
                                        $user->nombre_usuario = $user_name;
                                    if($user_date_birth!= "")
                                        $user->fecha_nacimiento_usuario = $user_date_birth;
                                    if($user_cellphone!= "")
                                        $user->movil_usuario = $user_cellphone;
                                    if($user_phone!= "")
                                        $user->telefono_usuario = $user_phone;
                                    if($id_user_identification_type!= "")
                                        $user->tipo_identificacion_usuario = $id_user_identification_type;
                                    if($user_id_number!= "")
                                        $user->identificacion_usuario = $user_id_number;
                                    if($id_city_birth != "")
                                        $user->codigo_ciudad = $id_city_birth;

                                    $password = str_random(8);
                                    $user->password = Hash::make($password);
                                    $user->save();

                                    $codigo_usuario = $user->codigo_usuario;

                                    $n_user_institution = new UsuarioInstitucion;
                                    $n_user_institution->codigo_usuario = $codigo_usuario;
                                    $n_user_institution->codigo_institucion = ID_INSTITUTION;
                                    $n_user_institution->codigo_estado = STATUS;
                                    $n_user_institution->fecha_registro_usuario = date('Y-m-d');
                                    $n_user_institution->hora_registro_usuario = date('H:m:i');
                                    $n_user_institution->save();

                                    $id_user_institution = $n_user_institution->codigo_usuario_institucion;

                                    $n_person = new Persona;
                                    $n_person->codigo_usuario = $codigo_usuario;
                                    $n_person->genero_persona = $id_sex;
                                    if($user_first_lastname!= "")
                                        $n_person->primer_apellido_persona = $user_first_lastname;
                                    if($user_second_lastname!= "")
                                        $n_person->segundo_apellido_persona = $user_second_lastname;
                                    if($user_academic_level!= "")
                                        $n_person->codigo_nivel_educacion = $id_user_academic_level;
                                    $n_person->save();

                                    $user_rol = RolUsuario::where('codigo_institucion', ID_INSTITUTION)->where('role_id', ID_ROL_INSTITUTION)->where('user_id', $codigo_usuario)->first();
                                    if(!$user_rol instanceof RolUsuario) {
                                        $user_rol = new RolUsuario;
                                        $user_rol->role_id = ID_ROL_INSTITUTION;
                                        $user_rol->user_id = $codigo_usuario;
                                        $user_rol->codigo_institucion = ID_INSTITUTION;
                                        $user_rol->save();
                                    }

                                    $user_rol_associated = RolUsuario::where('codigo_institucion', ID_INSTITUTION)->where('role_id', ID_ROL_ASSOCIATED)->where('user_id', $codigo_usuario)->first();
                                    if(!$user_rol_associated instanceof RolUsuario) {
                                        $user_rol_associated = new RolUsuario;
                                        $user_rol_associated->role_id = ID_ROL_ASSOCIATED;
                                        $user_rol_associated->user_id = $codigo_usuario;
                                        $user_rol_associated->codigo_institucion = ID_INSTITUTION;
                                        $user_rol_associated->save();
                                    }

                                    array_push($history, "- Se crea el usuario: " . $user_email ."\n");
                                    \Log::info("Creo el usuario: " . $user_email . "\n");
                                } else {
                                    DB::rollback();
                                    array_push($history, "- Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                    \Log::info("Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                    continue;
                                }
                            }else{
                                //UPDATE USER
                                $codigo_usuario = $user->codigo_usuario;

                                if($user_phone != "")
                                    $user->telefono_usuario = $user_phone;
                                if($id_user_identification_type != "")
                                    $user->tipo_identificacion_usuario = $id_user_identification_type;
                                if($user_cellphone != "")
                                    $user->movil_usuario = $user_cellphone;
                                if($user_id_number != "")
                                    $user->identificacion_usuario = $user_id_number;
                                if($id_city_birth != "")
                                    $user->codigo_ciudad = $id_city_birth;

                                $password = str_random(8);
                                $user->password = Hash::make($password);
                                $user->save();

                                $user_institution = $this->getusuarioInstitucion($codigo_usuario, ID_INSTITUTION);
                                if(!$user_institution instanceof UsuarioInstitucion){
                                    $user_identification = $this->getIdentificationUser($user_id_number);
                                    if (!$user_identification instanceof Usuario) {
                                        $n_user_institution = new UsuarioInstitucion;
                                        $n_user_institution->codigo_usuario = $codigo_usuario;
                                        $n_user_institution->codigo_institucion = ID_INSTITUTION;
                                        $n_user_institution->codigo_estado = STATUS;
                                        $n_user_institution->codigo_rol = ID_ROL_USER;
                                        $n_user_institution->fecha_registro_usuario = date('Y-m-d');
                                        $n_user_institution->hora_registro_usuario = date('H:m:i');
                                        $n_user_institution->save();
                                        $id_user_institution = $n_user_institution->codigo_usuario_institucion;

                                        $user_rol = RolUsuario::where('codigo_institucion', ID_INSTITUTION)->where('role_id', ID_ROL_INSTITUTION)->where('user_id', $codigo_usuario)->first();
                                        if(!$user_rol instanceof RolUsuario) {
                                            $user_rol = new RolUsuario;
                                            $user_rol->role_id = ID_ROL_INSTITUTION;
                                            $user_rol->user_id = $codigo_usuario;
                                            $user_rol->codigo_institucion = ID_INSTITUTION;
                                            $user_rol->save();
                                        }

                                        $user_rol_associated = RolUsuario::where('codigo_institucion', ID_INSTITUTION)->where('role_id', ID_ROL_ASSOCIATED)->where('user_id', $codigo_usuario)->first();
                                        if(!$user_rol_associated instanceof RolUsuario) {
                                            $user_rol_associated = new RolUsuario;
                                            $user_rol_associated->role_id = ID_ROL_ASSOCIATED;
                                            $user_rol_associated->user_id = $codigo_usuario;
                                            $user_rol_associated->codigo_institucion = ID_INSTITUTION;
                                            $user_rol_associated->save();
                                        }

                                        array_push($history, "- Se actualiza el usuario: " . $user_email . "\n");
                                        \Log::info("Actualiza el usuario: " . $user_email . "\n");
                                    } else {
                                        DB::rollback();
                                        array_push($history, "Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                        \Log::info("Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado UPDATE \n");
                                        continue;
                                    }
                                }
                                else{
                                    $id_user_institution = $user_institution->codigo_usuario_institucion;
                                    array_push($history, "- Usuario ya existe: " . $user_email . "\n");
                                    \Log::info("Usuario ya existe: " . $user_email . "\n");
                                    DB::rollback();
                                    continue;
                                }
                            }

                            //accept terms
                            $this->acceptTerms($user);

                            //create entity
                            if (isset($codigo_usuario) && !empty($codigo_usuario)) {
                                $response = $this->createEntity($codigo_usuario, $data_entity, ID_INSTITUTION);
                                array_push($history, $response[1] . "\n");
                                if (!$response[0]) {
                                    Log::info("267");
                                    DB::rollback();
                                    continue;
                                }
                            }

                            //validate responses convocatory for register
                            $inscription = $this->validateResponsesOfConvocatory($resul);
                            if ($inscription) {
                                Log::info("message true");
                                //upload of convocatory responses
                                $this->inscriptionToConvocatory();
                                array_push($history, 'Se inscribió a la convocatoria' . "\n");
                            } else {
                                //
                                Log::info("message false");
                            }
                            // Send notification to new User
                            $data = [];
                            $data['_inst'] = 61;
                            $data['_to'] = $user_email;
                            $data['_to_name'] = ucwords(strtolower($user_name));
                            $data['_subject'] = 'Confirmación de registro plataforma';
                            $data['_template'] = 'emails.user.restorepassword';
                            $data['_current_password'] = $password;
                            $data['_change_password']  = '/password/email';
                            SendEmail::notification($data);

                            DB::commit();

                        }else{
                            array_push($history, "Correo en formato no valido: " . $user_email . "\n");
                            \Log::info("Formato no valido: " . $user_email . "\n");
                            continue;
                        }
                    } catch (\Exception $e) {
                        DB::rollback();
                        Log::info('error catch');
                        Log::error($e->getMessage());
                        die;
                    }

                } else {
                    break;
                }

            }
            array_push($history, "Finalizo");

            // Send notification
            $data = [];
            $data['_inst'] = ID_INSTITUTION;
            $data['_to'] = 'juan.tabares@rutanmedellin.org';
            $data['to_copy'] = 'administracion@tuproyecto.com';
            $data['_to_name'] = 'CENTROS DEL VALLE DEL SOFTWARE';
            $data['_subject'] = 'Carga de datos';
            $data['_template'] = 'emails.user.notificationdata';
            $data['_history'] = $history;

            SendEmail::notification($data);
        });
        \Log::info("Finalizo");
    }

    //get id from option
    private function getIdOption(string $str_id, int $count)
    {
        $str_id = explode('-', trim($str_id));
        if (count($str_id) == $count) {
            return (int) $str_id[0];
        }
        return null;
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

    public static function getEmailUsuario($email) {
        return Usuario::where('correo_electronico', '=',  trim($email))->first();
    }

    public static function getIdentificationUser($identification)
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
                $message = "Ya existe una entidad con esa identificación: {$data['identificacion_usuario']}" . " \n";
                return [false, $message];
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
        $message = "Se creó la entidad: " . $data['nombre_usuario'] . "\n";
        return [true, $message];
    }

    public function validateDate($date, $format = 'Y-m-d')
    {
        $d = DateTime::createFromFormat($format, $date);
        return $d && $d->format($format) == $date;
    }

    public function validateData($results): void
    {
        Log::info('validando datos');
        $history = array();
        foreach($results as $key => $resul){
            //user data
            $data_user = [];
            $data_user['correo_electronico'] = strtolower(trim($resul['correo_electronico'])); //OBLIGAROTIO
            $data_user['nombre_usuario'] = trim($resul['nombre_usuario']); //OBLIGAROTIO
            $data_user['primer_apellido'] = trim($resul['primer_apellido']); //OBLIGAROTIO
            $data_user['segundo_apellido'] = trim($resul['segundo_apellido']);
            $user_sex = trim($resul['sexo']); //OBLIGAROTIO
            $data_user['sexo'] = $this->getIdOption($user_sex, 2);
            $user_city_birth = trim($resul['ciudad_nacimiento']); //OBLIGAROTIO
            $data_user['ciudad_nacimiento'] =  $this->getIdOption($user_city_birth, 4);
            //$date_birth = substr(trim($resul['fecha_de_nacimiento']),0,10);//OBLIGAROTIO
            //$data_user['fecha_de_nacimiento'] =  $this->getDateBirth($date_birth);
            $data_user['fecha_de_nacimiento'] =  substr(trim($resul['fecha_de_nacimiento']),0,10);
            $user_identification_type = trim($resul['tipo_identificacion']);//OBLIGAROTIO
            $data_user['tipo_identificacion'] =  $this->getIdOption($user_identification_type, 2);
            $data_user['numero_identificacion'] = trim($resul['numero_identificacion']); ////OBLIGAROTIO
            $data_user['celular'] = trim($resul['celular']); //OBLIGAROTIO
            $data_user['telefono'] = trim($resul['telefono']);
            $user_academic_level = trim($resul['nivel_academico']);//OBLIGAROTIO
            $data_user['nivel_academico'] = $this->getIdOption($user_academic_level, 2);//OBLIGAROTIO

            if (!filter_var($data_user['correo_electronico'], FILTER_VALIDATE_EMAIL)) {
                array_push($history, "- La fila " . ($key + 2). " tiene correo incorecto" . "\n");
            }

            if (empty($data_user['nombre_usuario']) or empty($data_user['primer_apellido'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene nombre o pellidos incompletos" . "\n");
            }

            if (is_null($data_user['sexo'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene sexo incorrecto" . "\n");
            }

            if (is_null($data_user['ciudad_nacimiento'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene ciudad incorrecta" . "\n");
            }

            if (!$this->validateDate($data_user['fecha_de_nacimiento'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene fecha_de_nacimiento incorrecta" . "\n");
            }

            if (is_null($data_user['tipo_identificacion'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene tipo_identificacion incompleto" . "\n");
            }

            if (empty($data_user['numero_identificacion'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene numero_identificacion incompleto" . "\n");
            }

            if (empty($data_user['celular'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene celular incompleto" . "\n");
            }

            if (is_null($data_user['nivel_academico'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene nivel_academico incorrecto" . "\n");
            }

            //datos entidad
            $data_entity = [];
            $data_entity['codigo_clase_empre_insti'] = $this->getIdOption(trim($resul['tipo_entidad']), 2); //empresa o proyecto
            $data_entity['codigo_tipo_identificacion'] = $this->getIdOption(trim($resul['tipo_identificacion_entidad']), 2);
            $data_entity['identificacion_usuario'] = trim($resul['numero_iden_entidad']);
            $data_entity['nombre_usuario'] = trim($resul['nombre_entidad']);
            $data_entity['codigo_ciudad'] = $this->getIdOption(trim($resul['ciudad_entidad']), 4);
            $data_entity['fecha_nacimiento_usuario'] = trim($resul['fecha_inicio_operacion']); //solo empresa
            $data_entity['codigo_categoria_proyecto'] = $this->getIdOption(trim($resul['macro_micro_sector']), 3); //empresa y proyecto
            $data_entity['codigo_etapa_proyecto'] =  $this->getIdOption(trim($resul['tipo_empresa']), 2);
            $data_entity['codigo_sector_interes'] =  $this->getIdOption(trim($resul['acti_economica_entidad']), 2);
            $data_entity['codigo_tipo_sociedad'] =  $this->getIdOption(trim($resul['naturaleza_juridica']), 2);
            $data_entity['cubrimiento_entidad'] =  $this->getIdOption(trim($resul['tamanio_empresa']), 2);
            $data_entity['correo_contacto'] = trim($resul['correo_entidad']);
            $data_entity['biografia_usuario'] = trim($resul['descripcion_entidad']); //biografia usuario
            $data_entity['telefono_usuario'] = trim($resul['telefono_entidad']);
            $data_entity['numero_whatsapp'] = trim($resul['celular_entidad']);

            if (is_null($data_entity['codigo_clase_empre_insti'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene tipo_entidad incorrecto" . "\n");
            } else {
                if ($data_entity['codigo_clase_empre_insti'] == 61) { //empresa = 61

                    if (is_null($data_entity['codigo_tipo_identificacion'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene tipo_identificacion_entidad incorrecto" . "\n");
                    }

                    if (empty($data_entity['identificacion_usuario'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene numero_iden_entidad incompleto" . "\n");
                    }

                    if (empty($data_entity['fecha_nacimiento_usuario'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene fecha_inicio_operacion incompleto" . "\n");
                    }


                    if (is_null($data_entity['codigo_sector_interes'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene acti_economica_entidad incorrecto" . "\n");
                    }

                    if (is_null($data_entity['codigo_tipo_sociedad'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene naturaleza_juridica incorrecto" . "\n");
                    }

                    if (is_null($data_entity['cubrimiento_entidad'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene tamanio_empresa incorrecto" . "\n");
                    }

                    if (empty($data_entity['numero_whatsapp'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene celular_entidad incompleto" . "\n");
                    }

                    if (empty($data_entity['telefono_usuario'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene telefono_entidad incompleto" . "\n");
                    }

                    if (empty($data_entity['correo_contacto'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene correo_entidad incompleto" . "\n");
                    }
                }
            }

            if (empty($data_entity['nombre_usuario'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene nombre_entidad incompleto" . "\n");
            }


            if (is_null($data_entity['codigo_categoria_proyecto'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene macro_micro_sector incorrecto" . "\n");
            }

            if (is_null($data_entity['codigo_ciudad'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene ciudad_entidad incorrecto" . "\n");
            }

            if (is_null($data_entity['codigo_etapa_proyecto'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene tipo_empresa incorrecto" . "\n");
            }

            if (empty($data_entity['biografia_usuario'])) {
                array_push($history, "- La fila " . ($key + 2). " tiene descripcion_entidad incompleto" . "\n");
            }

        }

        $content = implode($history);

            Storage::disk('local')->put('LogRutaN/LoarUserEntities.txt', $content);

            \Log::info("Fin validacion datos");

            if (count($history) > 0) {
                \Log::info("Hay datos incorrectos en excel, valida archivo Log en Storage/app/LogRutaN/LoarUserEntities.txt");
                die;
            }
            \Log::info("No hay errrores en la validacion");
            return;
    }

    private function acceptTerms(Usuario $usuario): void
    {
        $userInstitution = UsuarioInstitucion::where('codigo_usuario', '=',  $usuario->codigo_usuario )
                                            ->where('codigo_institucion', '=', ID_INSTITUTION)
                                            ->first();
        // Terms
        $terms = TerminosCondiciones::termsAndConditionsInstitution(TerminosCondiciones::getTypeTerms('terms'), ID_INSTITUTION);
        if($terms instanceof TerminosCondiciones) {
            $acceptanceTerms = AceptacionTerminos::where('codigo_usuario_institucion', $userInstitution->codigo_usuario_institucion)
                                                ->where('codigo_version_terminos', $terms->codigo_version_terminos)
                                                ->first();
            if(!$acceptanceTerms instanceof AceptacionTerminos) {
                $acceptanceTerms = new AceptacionTerminos();
                $acceptanceTerms->codigo_usuario_institucion = $userInstitution->codigo_usuario_institucion;
                $acceptanceTerms->codigo_version_terminos = $terms->codigo_version_terminos;
                $acceptanceTerms->codigo_estado = Estado::getState('active');
                $acceptanceTerms->fecha_aceptacion_terminos = date('Y-m-d H:i:s');
                $acceptanceTerms->save();
            }
        }

        // Privacy
        $privacy = TerminosCondiciones::termsAndConditionsInstitution(TerminosCondiciones::getTypeTerms('privacy'), ID_INSTITUTION);
        if($privacy instanceof TerminosCondiciones) {
            $acceptanceTerms = AceptacionTerminos::where('codigo_usuario_institucion', $userInstitution->codigo_usuario_institucion)
                                            ->where('codigo_version_terminos', $privacy->codigo_version_terminos)
                                            ->first();
            if(!$acceptanceTerms instanceof AceptacionTerminos) {
                $acceptanceTerms = new AceptacionTerminos();
                $acceptanceTerms->codigo_usuario_institucion = $userInstitution->codigo_usuario_institucion;
                $acceptanceTerms->codigo_version_terminos = $privacy->codigo_version_terminos;
                $acceptanceTerms->codigo_estado = Estado::getState('active');
                $acceptanceTerms->fecha_aceptacion_terminos = date('Y-m-d H:i:s');
                $acceptanceTerms->save();
            }
        }
    }

    private function validateResponsesOfConvocatory($resul): bool
    {
        Log::info('validando datos respuestas');
        $history = array();
        // foreach($results as $key => $resul){
            //user data
            $data_user = [];
            $data_user['vive_medellin'] = $this->getIdOption($resul['vive_medellin'], 2); //OBLIGAROTIO
            $data_user['barrio_vereda_comuna_zona_ciudadana'] = $this->getIdOption($resul['barrio_vereda_comuna_zona_ciudadana'], 4); //OBLIGAROTIO
            $data_user['nomenclatura_ciudadana'] = $this->getIdOption($resul['nomenclatura_ciudadana'], 2); //OBLIGAROTIO
            $data_user['direccion_ciudadana'] = trim($resul['direccion_ciudadana']); //OBLIGAROTIO
            $data_user['factura_servicios'] = trim($resul['factura_servicios']); //OBLIGAROTIO carga de archivo
            $data_user['estrato_socieconomico'] = $this->getIdOption($resul['estrato_socieconomico'], 2); //OBLIGAROTIO
            $data_user['caracterizacion_ciudadana'] = $this->getIdOption($resul['caracterizacion_ciudadana'], 2); //OBLIGAROTIO
            $data_user['empleado_actualmente'] = $this->getIdOption($resul['empleado_actualmente'], 2); //OBLIGAROTIO
            $data_user['nombre_empresa_labora'] = trim($resul['nombre_empresa_labora']); //OBLIGAROTIO texto
            $data_user['estado_civil'] = $this->getIdOption($resul['estado_civil'], 2); //OBLIGAROTIO
            $data_user['cabeza_hogar'] = $this->getIdOption($resul['cabeza_hogar'], 2); //OBLIGAROTIO
            $data_user['caracteristicas_diferenciales'] = $this->getIdOption($resul['caracteristicas_diferenciales'], 2); //OBLIGAROTIO
            $data_user['empresa_registrada'] = $this->getIdOption($resul['empresa_registrada'], 2); //OBLIGAROTIO
            $data_user['camara_comercio'] = trim($resul['camara_comercio']); //OBLIGAROTIO carga de archivo
            $data_user['naturaleza_juridica_convocatoria'] = $this->getIdOption($resul['naturaleza_juridica_convocatoria'], 2); //OBLIGAROTIO
            $data_user['tamanio_empresa_convocatoria'] = $this->getIdOption($resul['tamanio_empresa_convocatoria'], 2); //OBLIGAROTIO
            $data_user['productos_servicios_ofrece'] = trim($resul['productos_servicios_ofrece']); //OBLIGAROTIO
            $data_user['numero_empleados'] = trim($resul['numero_empleados']); //OBLIGAROTIO
            $data_user['importa'] = $this->getIdOption($resul['importa'], 2); //OBLIGAROTIO
            $data_user['exporta'] = $this->getIdOption($resul['exporta'], 2); //OBLIGAROTIO
            $data_user['asociada_red'] = $this->getIdOption($resul['asociada_red'], 2); //OBLIGAROTIO
            $data_user['asociada_unidad_productiva'] = $this->getIdOption($resul['asociada_unidad_productiva'], 2); //OBLIGAROTIO
            $data_user['pertenece_cluster'] = $this->getIdOption($resul['pertenece_cluster'], 2); //OBLIGAROTIO
            $data_user['nomenclatura_empresa'] = $this->getIdOption($resul['nomenclatura_empresa'], 2); //OBLIGAROTIO
            $data_user['direccion_empresa'] = trim($resul['direccion_empresa']); //OBLIGAROTIO
            $data_user['barrio_vereda_comuna_zona_empresa'] = $this->getIdOption($resul['barrio_vereda_comuna_zona_empresa'], 4); //OBLIGAROTIO
            $data_user['pertenece_sector_creativo_cultural'] = $this->getIdOption($resul['pertenece_sector_creativo_cultural'], 2); //OBLIGAROTIO
            $data_user['identificacion_iniciativa_negocio'] = $this->getIdOption($resul['identificacion_iniciativa_negocio'], 2); //OBLIGAROTIO
            // $data_user['fortalecimiento_pertinente'] = $this->getIdOption($resul['fortalecimiento_pertinente'], 2); //OBLIGAROTIO
            // $data_user['componente_tecnologico_1'] = $this->getIdOption($resul['componente_tecnologico_1'], 2); //OBLIGAROTIO
            // $data_user['componente_tecnologico_2'] = $this->getIdOption($resul['componente_tecnologico_2'], 2); //OBLIGAROTIO
            // $data_user['nuestra_solucion'] = trim($resul['nuestra_solucion']); //OBLIGAROTIO
            $data_user['logo'] = trim($resul['logo']); //carga archivo- string
            $data_user['perfil'] = trim($resul['perfil']); //
            // $data_user['describe_mercado'] = trim($resul['describe_mercado']); //OBLIGAROTIO
            // $data_user['sectores_aplicacion'] = $this->getIdOption($resul['sectores_aplicacion'], 2); //OBLIGAROTIO
            // $data_user['subsectores_aplicacion'] = $this->getIdOption($resul['subsectores_aplicacion'], 2); //OBLIGAROTIO
            // $data_user['tamanio_mercado'] = trim($resul['tamanio_mercado']); //OBLIGAROTIO
            // $data_user['estrategia_monetizacion'] = trim($resul['estrategia_monetizacion']); //OBLIGAROTIO
            // $data_user['competencia'] = trim($resul['competencia']); //OBLIGAROTIO
            // $data_user['ventaja_competitiva'] = trim($resul['ventaja_competitiva']); //OBLIGAROTIO
            // $data_user['tipo_propiedad_intelectual'] = $this->getIdOption($resul['tipo_propiedad_intelectual'], 2); //OBLIGAROTIO
            // $data_user['acceso_mercados'] = trim($resul['acceso_mercados']); //OBLIGAROTIO
            // $data_user['necesidades_comercializacion'] = trim($resul['necesidades_comercializacion']); //OBLIGAROTIO
            $data_user['integrante_1'] = $this->getIdOption($resul['integrante_1'], 2); //OBLIGAROTIO
            $data_user['nombre_integrante_1'] = trim($resul['nombre_integrante_1']); //OBLIGAROTIO
            $data_user['rol_integrante_1'] = trim($resul['rol_integrante_1']); //OBLIGAROTIO
            $data_user['describe_perfil_integrante_1'] = trim($resul['describe_perfil_integrante_1']); //OBLIGAROTIO
            $data_user['integrante_2'] = $this->getIdOption($resul['integrante_2'], 2); //OBLIGAROTIO
            $data_user['nombre_integrante_2'] = trim($resul['nombre_integrante_2']); //OBLIGAROTIO
            $data_user['rol_integrante_2'] = trim($resul['rol_integrante_2']); //OBLIGAROTIO
            $data_user['describe_perfil_integrante_2'] = trim($resul['describe_perfil_integrante_2']); //OBLIGAROTIO
            $data_user['integrante_3'] = $this->getIdOption($resul['integrante_3'], 2); //OBLIGAROTIO
            $data_user['nombre_integrante_3'] = trim($resul['nombre_integrante_3']); //OBLIGAROTIO
            $data_user['rol_integrante_3'] = trim($resul['rol_integrante_3']); //OBLIGAROTIO
            $data_user['describe_perfil_integrante_3'] = trim($resul['describe_perfil_integrante_3']); //OBLIGAROTIO
            $data_user['integrante_4'] = $this->getIdOption($resul['integrante_4'], 2); //OBLIGAROTIO
            $data_user['nombre_integrante_4'] = trim($resul['nombre_integrante_4']); //OBLIGAROTIO
            $data_user['rol_integrante_4'] = trim($resul['rol_integrante_4']); //OBLIGAROTIO
            $data_user['describe_perfil_integrante_4'] = trim($resul['describe_perfil_integrante_4']); //OBLIGAROTIO
            $data_user['cuenta_con_ventas'] = $this->getIdOption($resul['cuenta_con_ventas'], 2); //OBLIGAROTIO
            $data_user['ventas_anuales'] = trim($resul['ventas_anuales']); //OBLIGAROTIO
            $data_user['unidades_vendidas'] = trim($resul['unidades_vendidas']); //OBLIGAROTIO
            $data_user['tasa_crecimiento'] = trim($resul['tasa_crecimiento']); //OBLIGAROTIO
            $data_user['clientes_cautivos'] = trim($resul['clientes_cautivos']); //OBLIGAROTIO
            $data_user['porcentaje_recurrencia_compra'] = trim($resul['porcentaje_recurrencia_compra']); //OBLIGAROTIO
            $data_user['tiempo_salida_mercado'] = $this->getIdOption($resul['tiempo_salida_mercado'], 2); //OBLIGAROTIO
            $data_user['capitalizaciones_previas'] = $this->getIdOption($resul['capitalizaciones_previas'], 2); //OBLIGAROTIO
            $data_user['indica_valor'] = trim($resul['indica_valor']); //OBLIGAROTIO
            $data_user['numero_inversionistas_socios'] = trim($resul['numero_inversionistas_socios']); //OBLIGAROTIO
            $data_user['capital_requerido'] = trim($resul['capital_requerido']); //OBLIGAROTIO
            $data_user['forma_inscripcion'] = $this->getIdOption($resul['forma_inscripcion'], 2); //OBLIGAROTIO
            $data_user['sede_inscripcion'] = $this->getIdOption($resul['sede_inscripcion'], 2); //OBLIGAROTIO
            $data_user['como_se_entero'] = $this->getIdOption($resul['como_se_entero'], 2); //OBLIGAROTIO

            if (is_null($data_entity['vive_medellin']) || $data_entity['vive_medellin'] == 11846) {
                array_push($history, "- La fila " . ($key + 2). " no vive en medellín, no se registra a convocatoria" . "\n");
            } elseif ($data_entity['vive_medellin'] == 11845){

                if (is_null($data_user['barrio_vereda_comuna_zona_ciudadana'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene barrio_vereda_comuna_zona_ciudadana incorrecto" . "\n");
                }

                if (is_null($data_user['nomenclatura_ciudadana'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene nomenclatura_ciudadana incorrecto" . "\n");
                }

                if (empty($data_user['direccion_ciudadana'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene direccion_ciudadana incorrecto" . "\n");
                }

                if (empty($data_user['factura_servicios'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene factura_servicios incorrecto" . "\n");
                }

                if (is_null($data_user['estrato_socieconomico'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene estrato_socieconomico incorrecto" . "\n");
                }

                if (is_null($data_user['caracterizacion_ciudadana'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene caracterizacion_ciudadana incorrecto" . "\n");
                } else {
                    if (is_null($data_user['empleado_actualmente'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene empleado_actualmente incorrecto" . "\n");
                    } else {
                        if (is_null($data_user['nombre_empresa_labora'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene nombre_empresa_labora incorrecto" . "\n");
                        }
                    }

                }

                if (is_null($data_user['estado_civil'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene estado_civil incorrecto" . "\n");
                }

                if (is_null($data_user['cabeza_hogar'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene cabeza_hogar incorrecto" . "\n");
                }

                if (is_null($data_user['caracteristicas_diferenciales'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene caracteristicas_diferenciales incorrecto" . "\n");
                }

                if (is_null($data_user['empresa_registrada'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene empresa_registrada incorrecto" . "\n");
                } else {
                    if (empty($data_user['camara_comercio'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene camara_comercio incorrecto" . "\n");
                    }

                    if (is_null($data_user['naturaleza_juridica_convocatoria'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene naturaleza_juridica_convocatoria incorrecto" . "\n");
                    }

                    if (is_null($data_user['tamanio_empresa_convocatoria'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene tamanio_empresa_convocatoria incorrecto" . "\n");
                    }

                    if (empty($data_user['productos_servicios_ofrece'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene productos_servicios_ofrece incorrecto" . "\n");
                    }

                    if (empty($data_user['numero_empleados'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene numero_empleados incorrecto" . "\n");
                    }

                    if (is_null($data_user['importa'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene importa incorrecto" . "\n");
                    }

                    if (is_null($data_user['exporta'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene exporta incorrecto" . "\n");
                    }

                    if (is_null($data_user['asociada_red'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene asociada_red incorrecto" . "\n");
                    }

                    if (is_null($data_user['asociada_unidad_productiva'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene asociada_unidad_productiva incorrecto" . "\n");
                    }

                    if (is_null($data_user['pertenece_cluster'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene pertenece_cluster incorrecto" . "\n");
                    }

                    if (is_null($data_user['nomenclatura_empresa'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene nomenclatura_empresa incorrecto" . "\n");
                    }

                    if (empty($data_user['direccion_empresa'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene direccion_empresa incorrecto" . "\n");
                    }

                    if (is_null($data_user['barrio_vereda_comuna_zona_empresa'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene barrio_vereda_comuna_zona_empresa incorrecto" . "\n");
                    }
                }

                if (is_null($data_user['pertenece_sector_creativo_cultural'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene pertenece_sector_creativo_cultural incorrecto" . "\n");
                }

                if (is_null($data_user['identificacion_iniciativa_negocio'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene identificacion_iniciativa_negocio incorrecto" . "\n");
                } else {

                    //si identificacion_iniciativa_negocio es 12669-Tengo una idea que quiero comenzar a explorar
                    //entra a validar esta respuesta, fortalecimiento_pertinente
                    //tambien entra a validar respuesta componente_tecnologico_1
                    if ($data_user['identificacion_iniciativa_negocio'] == 12669) {

                        $data_user['fortalecimiento_pertinente'] = $this->getIdOption($resul['fortalecimiento_pertinente'], 2); //OBLIGAROTIO
                        if (is_null($data_user['fortalecimiento_pertinente'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene fortalecimiento_pertinente incorrecto" . "\n");
                        }

                        $data_user['componente_tecnologico_1'] = $this->getIdOption($resul['componente_tecnologico_1'], 2); //OBLIGAROTIO
                        if (is_null($data_user['componente_tecnologico_1'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene componente_tecnologico_1 incorrecto" . "\n");
                        }
                    }


                    if ($data_user['identificacion_iniciativa_negocio'] == 12670) {

                        $data_user['componente_tecnologico_2'] = $this->getIdOption($resul['componente_tecnologico_2'], 2); //OBLIGAROTIO
                        if (is_null($data_user['componente_tecnologico_2'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene componente_tecnologico_2 incorrecto" . "\n");
                        }
                    }

                    if ($data_user['identificacion_iniciativa_negocio'] == 12671) {

                        $data_user['evidencia_produc_servic'] = trim($resul['evidencia_produc_servic']); //OBLIGAROTIO carga archivo
                        if (empty($data_user['evidencia_produc_servic'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene evidencia_produc_servic incorrecto" . "\n");
                        }

                        $data_user['componente_tecnologico_3'] = $this->getIdOption($resul['componente_tecnologico_3'], 2); //OBLIGAROTIO
                        if (is_null($data_user['componente_tecnologico_3'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene componente_tecnologico_3 incorrecto" . "\n");
                        }

                        $data_user['problema_resolvemos'] = trim($resul['problema_resolvemos']); //OBLIGAROTIO
                        if (empty($data_user['problema_resolvemos'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene problema_resolvemos incorrecto" . "\n");
                        }

                        $data_user['nuestra_solucion'] = trim($resul['nuestra_solucion']); //OBLIGAROTIO
                        if (empty($data_user['nuestra_solucion'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene nuestra_solucion incorrecto" . "\n");
                        }

                        $data_user['describe_mercado'] = trim($resul['describe_mercado']); //OBLIGAROTIO
                        if (empty($data_user['describe_mercado'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene describe_mercado incorrecto" . "\n");
                        }

                        $data_user['sectores_aplicacion'] = $this->getIdOption($resul['sectores_aplicacion'], 2); //OBLIGAROTIO
                        if (is_null($data_user['sectores_aplicacion'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene sectores_aplicacion incorrecto" . "\n");
                        }

                        $data_user['subsectores_aplicacion'] = $this->getIdOption($resul['subsectores_aplicacion'], 2); //OBLIGAROTIO
                        if (is_null($data_user['subsectores_aplicacion'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene subsectores_aplicacion incorrecto" . "\n");
                        }

                        $data_user['tamanio_mercado'] = trim($resul['tamanio_mercado']); //OBLIGAROTIO
                        if (empty($data_user['tamanio_mercado'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene tamanio_mercado incorrecto" . "\n");
                        }

                        $data_user['estrategia_monetizacion'] = trim($resul['estrategia_monetizacion']); //OBLIGAROTIO
                        if (empty($data_user['estrategia_monetizacion'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene estrategia_monetizacion incorrecto" . "\n");
                        }

                        $data_user['competencia'] = trim($resul['competencia']); //OBLIGAROTIO
                        if (empty($data_user['competencia'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene competencia incorrecto" . "\n");
                        }

                        $data_user['ventaja_competitiva'] = trim($resul['ventaja_competitiva']); //OBLIGAROTIO
                        if (empty($data_user['ventaja_competitiva'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene ventaja_competitiva incorrecto" . "\n");
                        }

                        $data_user['tipo_propiedad_intelectual'] = $this->getIdOption($resul['tipo_propiedad_intelectual'], 2); //OBLIGAROTIO
                        if (is_null($data_user['tipo_propiedad_intelectual'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene tipo_propiedad_intelectual incorrecto" . "\n");
                        }


                        $data_user['acceso_mercados'] = trim($resul['acceso_mercados']); //OBLIGAROTIO
                        if (empty($data_user['acceso_mercados'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene acceso_mercados incorrecto" . "\n");
                        }

                        $data_user['necesidades_comercializacion'] = trim($resul['necesidades_comercializacion']); //OBLIGAROTIO
                        if (empty($data_user['necesidades_comercializacion'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene necesidades_comercializacion incorrecto" . "\n");
                        }


                    }

                    // if (is_null($data_user['subsectores_aplicacion'])) {
                    //     array_push($history, "- La fila " . ($key + 2). " tiene subsectores_aplicacion incorrecto" . "\n");
                    // }

                    // if (empty($data_user['tamanio_mercado'])) {
                    //     array_push($history, "- La fila " . ($key + 2). " tiene tamanio_mercado incorrecto" . "\n");
                    // }

                    // if (empty($data_user['estrategia_monetizacion'])) {
                    //     array_push($history, "- La fila " . ($key + 2). " tiene estrategia_monetizacion incorrecto" . "\n");
                    // }

                    // if (empty($data_user['competencia'])) {
                    //     array_push($history, "- La fila " . ($key + 2). " tiene competencia incorrecto" . "\n");
                    // }

                    // if (empty($data_user['ventaja_competitiva'])) {
                    //     array_push($history, "- La fila " . ($key + 2). " tiene ventaja_competitiva incorrecto" . "\n");
                    // }

                }

                if (is_null($data_user['cuenta_con_ventas'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene cuenta_con_ventas incorrecto" . "\n");
                } else {

                    if ($data_user['cuenta_con_ventas'] == 13031) {
                        if (is_null($data_user['tiempo_salida_mercado'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene tiempo_salida_mercado incorrecto" . "\n");
                        }
                    } else {
                        if (empty($data_user['ventas_anuales'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene ventas_anuales incorrecto" . "\n");
                        }

                        if (empty($data_user['unidades_vendidas'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene unidades_vendidas incorrecto" . "\n");
                        }

                        if (empty($data_user['tasa_crecimiento'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene tasa_crecimiento incorrecto" . "\n");
                        }

                        if (empty($data_user['clientes_cautivos'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene clientes_cautivos incorrecto" . "\n");
                        }

                        if (empty($data_user['porcentaje_recurrencia_compra'])) {
                            array_push($history, "- La fila " . ($key + 2). " tiene porcentaje_recurrencia_compra incorrecto" . "\n");
                        }
                    }
                }

                if (is_null($data_user['capitalizaciones_previas'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene capitalizaciones_previas incorrecto" . "\n");
                } else {
                    if (empty($data_user['indica_valor'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene indica_valor incorrecto" . "\n");
                    }

                    if (empty($data_user['numero_inversionistas_socios'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene numero_inversionistas_socios incorrecto" . "\n");
                    }

                    if (empty($data_user['capital_requerido'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene capital_requerido incorrecto" . "\n");
                    }
                }

                if (is_null($data_user['forma_inscripcion'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene forma_inscripcion incorrecto" . "\n");
                } elseif($data_user['forma_inscripcion'] == 13115) {
                    if (is_null($data_user['sede_inscripcion'])) {
                        array_push($history, "- La fila " . ($key + 2). " tiene sede_inscripcion incorrecto" . "\n");
                    }
                }

                if (is_null($data_user['como_se_entero'])) {
                    array_push($history, "- La fila " . ($key + 2). " tiene como_se_entero incorrecto" . "\n");
                }

            }

            // $content = implode($history);

            //Storage::disk('local')->put('LogRutaN/LoarUserEntities.txt', $content);

            \Log::info("Fin validacion datos");

            if (count($history) > 0) {
                \Log::info("Hay datos incorrectos en excel");
                return false;
            }
            \Log::info("No hay errrores en la validacion respuestas convocatoria");
            return true;

        // }
    }

    private function inscriptionToConvocatory()
    {
        //
        Log::info("inscriptionToConvocatory true");
    }
}