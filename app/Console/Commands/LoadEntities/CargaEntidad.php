<?php

namespace App\Console\Commands\LoadEntities;

use Log, Lang, Storage, Excel, DB, SendEmail, Hash, TuProyecto, DateTime, Config;

use App\Models\Core\Estado,
    App\Models\Seguridad\Usuario,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Core\Persona,
    App\Models\Seguridad\RolUsuario,
    App\Models\Param\TerminosCondiciones,
    App\Models\Seguridad\AceptacionTerminos;

use App\Console\Commands\SiinovaBolivar\LoadData;


class CargaEntidad
{

    /**
     * save entities
     * @param  array $data_entity
     * @return Entity
     */
    public static function store($id_user, $data_entity = [], $id_institution): Entity
    {
        try {

            //User
            $user = new Usuario;
            $user->codigo_estado = Estado::getState('active');
            $user->nombre_usuario = $data_entity['razon_social'];
            $user->biografia_usuario = $data_entity['biografia_usuario'];
            $user->codigo_ciudad = $data_entity['codigo_ciudad'];
            $user->tipo_usuario = Usuario::typeUser('entity');
            $user->imagen_usuario = Config::get('tuproyecto.no_image');
            $username = TuProyecto::unwantedCharacters($data_entity['razon_social']);

            // Validate unique nickname
            $usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
            $user->nickname_usuario = $usernickname;

            if($data_entity['identificacion_usuario'] != ''){

                    // Validate User
                $validate_user= Usuario::join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                    ->where('identificacion_usuario', $data_entity['identificacion_usuario'])
                    ->where('tipo_usuario', Usuario::typeUser('entity'))
                    ->where('usuario_institucion.codigo_institucion', '=', $id_institution)
                    ->first();

                if($validate_user instanceof Usuario) {

                    Log::info(sprintf('%s:%s', 'LoadEntity siinova:store', 'Ya existe una empresa con esa identificacion'));
                    $message = "Ya existe una entidad con esa identificación: {$data_entity['identificacion_usuario']}";

                    /* retorna bool para validar si se crea usuario
                    retorna el mensaje
                    retorna null para que no dé error al intentar recuperar 3er elemento del array */

                    return [false, $message, null];
                }

                $user->identificacion_usuario = $data_entity['identificacion_usuario'];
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
            $entity->fill($data_entity);
            $entity->codigo_usuario = $user->codigo_usuario;
            $entity->seg_codigo_usuario = $id_user;
            $entity->codigo_clase_empre_insti = $data_entity['codigo_clase_empre_insti'];
            $entity->codigo_tipo_identificacion = $data_entity['codigo_tipo_identificacion'];
            $entity->correo_contacto_entidad = $data_entity['correo_contacto'];

            $entity->save();

            //Data Entity
            $dataEntity = new DatoEntidad;
            $dataEntity->codigo_usuario_institucion = $userInstitution->codigo_usuario_institucion;
            $dataEntity->codigo_privacidad_contenido = PrivacidadContenido::getPrivacy('public');
            $dataEntity->codigo_estado = Estado::getState('active');
            $dataEntity->codigo_categoria_proyecto = $data_entity['codigo_categoria_proyecto'];

            $classEntrepreneurship = ClaseEmprendimientoInstitucion::find($entity->codigo_clase_empre_insti);
            if(!$classEntrepreneurship instanceof ClaseEmprendimientoInstitucion) {
                Log::info('No se encuentra ClaseEmprendimientoInstitucion');
                die;
            }

            switch ($classEntrepreneurship->codigo_clase_emprendimiento) {
                case ClaseEmprendimiento::getClass('project'):
                    if($data_entity['codigo_etapa_proyecto'] != ''){
                        $dataEntity->codigo_etapa_proyecto = $data_entity['codigo_etapa_proyecto'];
                    }
                break;

                case ClaseEmprendimiento::getClass('enterprise'):
                    if($data_entity['codigo_etapa_proyecto']){
                        $dataEntity->codigo_etapa_proyecto = $data_entity['codigo_etapa_proyecto'];
                    }
                break;
            }

            $dataEntity->save();
            $message = "Se creó la entidad: " . $data_entity['razon_social'];

            /* retorna bool para validar si se crea usuario
            retorna el mensaje
            retorna codigo_usuario de la entidad creada */
            return [true, $message, $user->codigo_usuario];

        } catch (\Exception $e) {
            Log::error(sprintf('%s:%s', 'CargaEntidad::store ', $e->getMessage()));
            throw new \Exception("Error Processing Save Entity");
        }

    }

    /**
     * actualiza entidad
     * @param  array $data_user
     * @return int $codigo_usuario
     */
 /*    public static function update($data_user, $data_require, $id_user)
    {

        Log::info($data_user);
        $codigo_usuario = $id_user;
        $password = str_random(8);
        $password = Hash::make($password);

        if ($data_require['nombre_usuario'] == true && $data_require['fecha_nacimiento'] == true && $data_require['movil'] == true &&
            $data_require['tipo_identificacion'] == true && $data_user['numero_identificacion'] == true && $data_require['sexo'] == true &&
            $data_require['primer_apellido'] == true && $data_require['segundo_apellido'])
        {

            Usuario::where('codigo_usuario', $codigo_usuario)
                ->update(['nombre_usuario' => $data_user['nombre_usuario'],
                        'fecha_nacimiento_usuario' => $data_user['fecha_nacimiento'],
                        'telefono_usuario' => $data_user['movil'],
                        'tipo_identificacion_usuario' => $data_user['tipo_identificacion'] ,
                        'identificacion_usuario' => $data_user['numero_identificacion'],
                        'codigo_ciudad' => $data_user['ciudad_nacimiento'],
                        'password' => $password
                    ]);

            Persona::where('codigo_usuario', $codigo_usuario)
                ->update(['genero_persona' => $data_user['sexo'],
                        'primer_apellido_persona' => $data_user['primer_apellido'],
                        'segundo_apellido_persona' => $data_user['segundo_apellido'],
                        ]);

        }

        Log::info("Se actualiza el usuario...");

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
                    DB::rollback();

                    $log['usuario'] = "Usuario con codigo de identificacion : " . $data_user['numero_identificacion'] . " ya se encuentra registrado";
                    $history[] = [
                        'correo'        => $data_user['correo_electronico'],
                        'usuario'       => $log['usuario'],
                        'entidad'       => '',
                        'convocatoria'  => ''
                    ];
                    //continue;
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
                //continue;
        }
    } */
}
