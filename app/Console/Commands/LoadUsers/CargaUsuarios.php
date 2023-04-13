<?php

namespace App\Console\Commands\LoadUsers;

use Log, Lang, Storage, Excel, DB, SendEmail, Hash, TuProyecto, DateTime, Config;

use App\Models\Core\Estado,
    App\Models\Seguridad\Usuario,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Core\Persona,
    App\Models\Seguridad\RolUsuario,
    App\Models\Param\TerminosCondiciones,
    App\Models\Seguridad\AceptacionTerminos;

use App\Console\Commands\SiinovaBolivar\LoadData;


class CargaUsuarios
{

    /**
     * guarda usuarios
     * @param  array $data_user
     * @return Usuario
     */
    public static function store($data_user, $data_require = []): Usuario
    {
        try {

            // Validate unique nickname
            if ($data_user['id_institucion'] != 62) {
                $username = TuProyecto::unwantedCharacters($data_user['nombre_usuario']);
                $usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
            }


            $user = new Usuario;
            $user->correo_electronico = $data_user['correo_electronico'];
            $user->codigo_estado = Estado::getState('active');

            if(isset($data_require['nombre_usuario']) && $data_require['nombre_usuario'])
                $user->nombre_usuario = $data_user['nombre_usuario'];

            if(isset($data_require['fecha_nacimiento']) && $data_require['fecha_nacimiento'])
                $user->fecha_nacimiento_usuario = $data_user['fecha_nacimiento'];

            if(isset($data_require['movil']) && $data_require['movil'])
                $user->movil_usuario = $data_user['movil'];

            if(isset($data_require['telefono']) && $data_require['telefono'])
                $user->telefono_usuario = $data_user['telefono'];

            if(isset($data_require['direccion_usuario']) && $data_require['direccion_usuario'])
                $user->direccion_usuario = $data_user['direccion_usuario'];

            if(isset($data_require['tipo_identificacion']) && $data_require['tipo_identificacion'])
                $user->tipo_identificacion_usuario = $data_user['tipo_identificacion'];

            if(isset($data_require['numero_identificacion']) && $data_require['numero_identificacion'])
                $user->identificacion_usuario = $data_user['numero_identificacion'];

            if(isset($data_require['ciudad_nacimiento']) && $data_require['ciudad_nacimiento'])
                $user->codigo_ciudad = $data_user['ciudad_nacimiento'];

            $password = str_random(8);
            $user->password = Hash::make($password);

            if ($data_user['id_institucion'] != 62) {
                $user->nickname_usuario = $usernickname;
            }

            $user->save();

            $user->password = $password;

            $n_user_institution = new UsuarioInstitucion;
            $n_user_institution->codigo_usuario = $user->codigo_usuario;
            $n_user_institution->codigo_institucion = $data_user['id_institucion'];
            $n_user_institution->codigo_estado = Estado::getState('active');
            $n_user_institution->fecha_registro_usuario = date('Y-m-d');
            $n_user_institution->hora_registro_usuario = date('H:m:i');

            //para que no envie al usuario a step/perfil
            if ($data_user['usuario_institucion']) {
                $n_user_institution->fecha_registro_info_basica = date('Y-m-d H:i:s');
            }

            $n_user_institution->save();

            //$id_user_institution = $n_user_institution->codigo_usuario_institucion;

            $n_person = new Persona;
            $n_person->codigo_usuario = $user->codigo_usuario;

            if(isset($data_require['sexo']) && $data_require['sexo'])
                $n_person->genero_persona = $data_user['sexo'];

            if(isset($data_require['primer_apellido']) && $data_require['primer_apellido'])
                $n_person->primer_apellido_persona = $data_user['primer_apellido'];

            if(isset($data_require['segundo_apellido']) && $data_require['segundo_apellido'])
                $n_person->segundo_apellido_persona = $data_user['segundo_apellido'];

            if(isset($data_require['nivel_academico']) && $data_require['nivel_academico'])
                $n_person->codigo_nivel_educacion = $data_user['nivel_academico'];

            $n_person->save();

            $user_rol = RolUsuario::where('codigo_institucion', $data_user['id_institucion'])
                                        ->where('role_id', $data_user['id_rol_institucion'])
                                        ->where('user_id', $user->codigo_usuario)
                                        ->first();

            if(!$user_rol instanceof RolUsuario) {
                $user_rol = new RolUsuario;
                $user_rol->role_id = $data_user['id_rol_institucion'];
                $user_rol->user_id = $user->codigo_usuario;
                $user_rol->codigo_institucion = $data_user['id_institucion'];
            $user_rol->save();
            }

            $user_rol_associated = RolUsuario::where('codigo_institucion', $data_user['id_institucion'])
                                                ->where('role_id', $data_user['id_rol_associated'])
                                                ->where('user_id', $user->codigo_usuario)
                                                ->first();

            if(!$user_rol_associated instanceof RolUsuario) {
                $user_rol_associated = new RolUsuario;
                $user_rol_associated->role_id = $data_user['id_rol_associated'];
                $user_rol_associated->user_id = $user->codigo_usuario;
                $user_rol_associated->codigo_institucion = $data_user['id_institucion'];
            $user_rol_associated->save();
            }

            Log::info("Se crea el usuario...");
            return $user;

        } catch (\Exception $e) {
            Log::error(sprintf('%s:%s', 'CargaUsuarios::store ', $e->getMessage()));
            throw new \Exception("Error Processing Save User");
        }

    }

    /**
     * actualiza usuario
     * @param  array $data_user
     * @return string $password
     */
    public static function update($data_user, $data_require, $user, $password)
    {

        Log::info($password);

        if (!$user->nickname_usuario) {
            $username = TuProyecto::unwantedCharacters($data_user['nombre_usuario']);
            $usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
            $user->nickname_usuario = $usernickname;
        }

        if($data_require['nombre_usuario'])
            $user->nombre_usuario = $data_user['nombre_usuario'];

        if($data_require['fecha_nacimiento'])
            $user->fecha_nacimiento_usuario = $data_user['fecha_nacimiento'];

        if($data_require['movil'])
            $user->movil_usuario = $data_user['movil'];

        if($data_require['telefono'])
            $user->telefono_usuario = $data_user['telefono'];

        if($data_require['tipo_identificacion'])
            $user->tipo_identificacion_usuario = $data_user['tipo_identificacion'];

        if($data_require['numero_identificacion'])
            $user->identificacion_usuario = $data_user['numero_identificacion'];

        if($data_require['ciudad_nacimiento'])
            $user->codigo_ciudad = $data_user['ciudad_nacimiento'];

        $user->password = Hash::make($password);
        $user->save();

        $user->password = $password;

        $person = Persona::where('codigo_usuario', '=', $user->codigo_usuario);

        //$person->codigo_usuario = $user->codigo_usuario;

        if($data_require['sexo'])
            $person->genero_persona = $data_user['sexo'];

        if($data_require['primer_apellido'])
            $person->primer_apellido_persona = $data_user['primer_apellido'];

        if($data_require['segundo_apellido'])
            $person->segundo_apellido_persona = $data_user['segundo_apellido'];

        if($data_require['nivel_academico'])
            $person->codigo_nivel_educacion = $data_user['nivel_academico'];

        $person->save();

        $user_institution = LoadData::getusuarioInstitucion($codigo_usuario, ID_INSTITUTION);

        if(!$user_institution instanceof UsuarioInstitucion){
            $user_identification = LoadData::getIdentificationUser($data_user['numero_identificacion']);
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
            } else {

                    $log['usuario'] = "Usuario con número de identificacion : " . $data_user['numero_identificacion'] . " ya se encuentra registrado";
                    $history[] = [
                        'correo'        => $data_user['correo_electronico'],
                        'usuario'       => $log['usuario'],
                        'entidad'       => '',
                        'convocatoria'  => '',
                        'evaluacion'    => '',
                    ];
            }
        } else {
            $id_user_institution = $user_institution->codigo_usuario_institucion;
            $log['usuario'] = 'Se actualiza el usuario...';
            $history[] = [
                'correo'        => $data_user['correo_electronico'],
                'usuario'       => $log['usuario'],
                'entidad'       => '',
                'convocatoria'  => '',
                'evaluacion'    => '',
            ];
        }

        Log::info("Se actualiza el usuario...");
        return $user;
    }

    /**
     * método que permite aceptar terminos y condiciones
     * de la plataforma
     * @param Usuario $usuario
     * @param int $codigo_institucion
     * @return void
     */
    public static function acceptTerms(Usuario $usuario, $codigo_institucion): void
    {
        try {
            $userInstitution = UsuarioInstitucion::where('codigo_usuario', '=',  $usuario->codigo_usuario )
                                                ->where('codigo_institucion', '=', $codigo_institucion)
                                                ->first();
            if (!$userInstitution instanceof UsuarioInstitucion) {
                throw new \Exception("Error No se encuentra UsuarioInstitucion en acceptTerms");
            }
            // Terms
            $terms = TerminosCondiciones::termsAndConditionsInstitution(TerminosCondiciones::getTypeTerms('terms'), $codigo_institucion);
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
            $privacy = TerminosCondiciones::termsAndConditionsInstitution(TerminosCondiciones::getTypeTerms('privacy'), $codigo_institucion);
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
        } catch (\Exception $e) {
            Log::error(sprintf('%s:%s', 'CargaUsuarios::acceptTerms ', $e->getMessage()));
            throw new \Exception("Error Processing acceptTerms");
        }
    }

}
//este es el correcto
