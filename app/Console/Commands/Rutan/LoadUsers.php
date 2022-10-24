<?php

namespace App\Console\Commands\Rutan;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

use Log, Lang, Storage, Excel, DB, SendEmail, Hash;

use App\Models\Seguridad\Usuario,
    App\Models\Seguridad\RolUsuario,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Core\Persona,
    App\Models\Param\Institucion,
    App\Models\Core\Estado;

class LoadUsers extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'rutan:loadusers';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Cargue de usuarios';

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
        //constants
        define("ID_INSTITUTION", 61);
        define("STATUS", 8);
        define("ID_ROL_INSTITUTION", 77);
        define("ID_ROL_ASSOCIATED", 39);
        define("ID_ROL_USER", 3);

        $history = array();
        Excel::load('users_entity_rutan.xlsx', function($reader) use($history) {
            $results = $reader->get()->toArray();
            Log::info('registro');
            foreach($results as $resul){
                //user data
                $user_email = strtolower(trim($resul['correo_electronico'])); //user email
                $user_name = trim($resul['nombre_usuario']); //user name
                $user_first_lastname = trim($resul['primer_apellido']); //user first lastname
                $user_second_lastname = trim($resul['segundo_apellido']); //user second lastname
                $user_sex = trim($resul['sexo']);
                $id_sex = $this->getIdOption($user_sex); //user sex
                $user_city_birth = trim($resul['ciudad_nacimiento']);
                $id_city_birth =  $this->getIdOption($user_city_birth); //city of birth
                $date_birth = substr(trim($resul['fecha_de_nacimiento']),0,10);
                $user_date_birth =  $this->getDateBirth($date_birth); //user date birth
                $user_identification_type = trim($resul['tipo_identificacion']);
                $id_user_identification_type =  $this->getIdOption($user_identification_type); //user type identification
                $user_id_number = trim($resul['numero_identificacion']); //user id number
                $user_cellphone = trim($resul['celular']); //user cellphone
                $user_phone = trim($resul['telefono']); //user phone
                $user_academic_level = trim($resul['nivel_academico']);
                $id_user_academic_level =   $this->getIdOption($user_academic_level);//user id academic level

                if($user_email != ""){
                    $codigo_usuario = "";
                    $codigo_usuario_institucion = "";
                    $filter_mail = filter_var($user_email, FILTER_VALIDATE_EMAIL);
                    
                    DB::beginTransaction();
                    try {
                        if($filter_mail){
                            $user = $this->getEmailUsuario($user_email);
                            if(!$user instanceof Usuario){
                                $user_identification = $this->getIdentificationUser($user_id_number);
                                if (!$user_identification instanceof Usuario) {
                                    $new_user = new Usuario;
                                    $new_user->correo_electronico = $user_email;
                                    $new_user->codigo_estado = Estado::getState('active');
                                    if($user_name!= "")
                                        $new_user->nombre_usuario = $user_name;
                                    if($user_date_birth!= "")
                                        $new_user->fecha_nacimiento_usuario = $user_date_birth;
                                    if($user_cellphone!= "")
                                        $new_user->movil_usuario = $user_cellphone;
                                    if($user_phone!= "")
                                        $new_user->telefono_usuario = $user_phone;
                                    if($id_user_identification_type!= "")
                                        $new_user->tipo_identificacion_usuario = $id_user_identification_type;
                                    if($user_id_number!= "")
                                        $new_user->identificacion_usuario = $user_id_number;
                                    if($id_city_birth != "")
                                        $new_user->codigo_ciudad = $id_city_birth;
                                
                                    $password = str_random(8);
                                    $new_user->password = Hash::make($password);
                                    $new_user->save();
    
                                    $codigo_usuario = $new_user->codigo_usuario;
    
                                    $n_user_institution = new UsuarioInstitucion;
                                    $n_user_institution->codigo_usuario = $codigo_usuario;
                                    $n_user_institution->codigo_institucion = Institucion::institution('rutan');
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
    
                                    array_push($history, "Creo el usuario: " . $user_email ."\n");
                                    \Log::info("Creo el usuario: " . $user_email . "\n");
                                } else {
                                    array_push($history, "Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                    \Log::info("Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                }
                            }else{
                                //UPDATE USER
                                $id_user = $user->codigo_usuario;
    
                                if($user_phone!= "")
                                    $user->telefono_usuario = $user_phone;
                                if($id_user_identification_type != "")
                                    $user->tipo_identificacion_usuario = $id_user_identification_type;
                                if($user_cellphone != "")
                                    $user->movil_usuario = $user_cellphone;
                                if($user_id_number != "")
                                    $user->identificacion_usuario = $user_id_number;
                                if($id_city_birth != "")
                                $new_user->codigo_ciudad = $id_city_birth;
                        
                                $password = str_random(8);
                                $user->password = Hash::make($password);
                                $user->save();
    
                                $user_institution = $this->getusuarioInstitucion($id_user, ID_INSTITUTION);
                                if(!$user_institution instanceof UsuarioInstitucion){
                                    $user_identification = $this->getIdentificationUser($user_id_number);
                                    if (!$user_identification instanceof Usuario) {
                                        $n_user_institution = new UsuarioInstitucion;
                                        $n_user_institution->codigo_usuario = $id_user;
                                        $n_user_institution->codigo_institucion = ID_INSTITUTION;
                                        $n_user_institution->codigo_estado = STATUS;
                                        $n_user_institution->codigo_rol = ID_ROL_USER;
                                        $n_user_institution->fecha_registro_usuario = date('Y-m-d');
                                        $n_user_institution->hora_registro_usuario = date('H:m:i');
                                        $n_user_institution->save();
                                        $id_user_institution = $n_user_institution->codigo_usuario_institucion;
    
                                        $user_rol = RolUsuario::where('codigo_institucion', ID_INSTITUTION)->where('role_id', ID_ROL_INSTITUTION)->where('user_id', $id_user)->first();
                                        if(!$user_rol instanceof RolUsuario) {
                                            $user_rol = new RolUsuario;
                                            $user_rol->role_id = ID_ROL_INSTITUTION;
                                            $user_rol->user_id = $id_user;
                                            $user_rol->codigo_institucion = ID_INSTITUTION;
                                            $user_rol->save();
                                        }
    
                                        $user_rol_associated = RolUsuario::where('codigo_institucion', ID_INSTITUTION)->where('role_id', ID_ROL_ASSOCIATED)->where('user_id', $id_user)->first();
                                        if(!$user_rol_associated instanceof RolUsuario) {
                                            $user_rol_associated = new RolUsuario;
                                            $user_rol_associated->role_id = ID_ROL_ASSOCIATED;
                                            $user_rol_associated->user_id = $id_user;
                                            $user_rol_associated->codigo_institucion = ID_INSTITUTION;
                                            $user_rol_associated->save();
                                        }
    
                                        // Send notification to Update User
                                        $data = [];
                                        $data['_inst'] = ID_INSTITUTION;
                                        $data['_to'] = $user_email;
                                        $data['_to_name'] = ucwords(strtolower($user_name));
                                        $data['_subject'] = 'Confirmación de registro plataforma';
                                        $data['_template'] = 'emails.user.restorepassword';
                                        $data['_current_password'] = $password;
                                        $data['_change_password']  = '/password/email';
                                        SendEmail::notification($data);
                                        DB::commit();
    
                                        array_push($history, "Creo el usuario: " . $user_email . "\n");
                                        \Log::info("Creo el usuario: " . $user_email . "\n");
                                    } else {
                                        array_push($history, "Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                        \Log::info("Usuario con codigo de identificacion : " . $user_id_number . " ya se encuentra registrado \n");
                                    }
                                }
                                else{
                                    $id_user_institution = $user_institution->codigo_usuario_institucion;
                                    array_push($history, "Usuario ya existe: " . $user_email . "\n");
                                    \Log::info("Usuario ya existe: " . $user_email . "\n");
                                }
                            }
                        }else{
                            array_push($history, "Correo en formato no valido: " . $user_email . "\n");
                            \Log::info("Formato no valido: " . $user_email . "\n");
                        }
                    } catch (\Exception $e) {
                        DB::rollback();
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
            $data['to_copy'] = 'aministracion@tuproyecto.com';
            $data['_to_name'] = 'CENTROS DEL VALLE DEL SOFTWARE';
            $data['_subject'] = 'Carga de datos';
            $data['_template'] = 'emails.user.notificationdata';
            $data['_history'] = $history;

            SendEmail::notification($data);
        });
        \Log::info("Finalizo");
    }

    //get id from option
    private function getIdOption($str_id)
    {
        $str_id = explode('-',trim($str_id));
        if(isset($str_id) && !empty($str_id)){
            $id = (int) $str_id[0];
        }else{
            $id = null;
        }
        return $id;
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
        $query->select('*');
        $query->join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
        $query->where('usuario_institucion.codigo_institucion', '=', '61');
        $query->where('usuario.identificacion_usuario', '=', trim($identification));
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