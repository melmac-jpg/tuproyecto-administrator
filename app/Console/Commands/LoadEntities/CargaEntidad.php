<?php

namespace App\Console\Commands\LoadEntities;

use Log, DB, Hash, TuProyecto, Config;

use App\Models\Core\DatoEntidad,
    App\Models\Core\ClaseEmprendimientoInstitucion,
    App\Models\Core\ClaseEmprendimiento,
    App\Models\Core\Entidad,
    App\Models\Core\Estado,
    App\Models\Core\UsuarioInstitucion,
    App\Models\Core\Persona,
    App\Models\Core\PrivacidadContenido,
    App\Models\Seguridad\Usuario,
    App\Models\Seguridad\Rol,
    App\Models\Seguridad\RolUsuario,
    App\Models\Seguridad\AceptacionTerminos,
    App\Models\Param\TerminosCondiciones;

use App\Console\Commands\SiinovaBolivar\LoadData;

class CargaEntidad
{

    /**
     * save entities
     * @param  array $data_entity
     * @return Entity
     */
    public static function store($id_user, $data_entity = [], $id_institution)
    {
        try {
            //User
            $user = new Usuario;
            $user->codigo_estado = Estado::getState('active');
            $user->nombre_usuario = $data_entity['nombre_usuario'];
            $user->biografia_usuario = $data_entity['biografia_usuario'];
            $user->codigo_ciudad = $data_entity['codigo_ciudad'];
            $user->tipo_usuario = Usuario::typeUser('entity');
            $user->imagen_usuario = Config::get('tuproyecto.no_image');
            $user->telefono_usuario = $data_entity['telefono_usuario'];
            $user->numero_whatsapp = $data_entity['numero_whatsapp'];
            $user->fecha_nacimiento_usuario = $data_entity['fecha_nacimiento_usuario'];
            $user->pagina_web_usuario = $data_entity['pagina_web_usuario'];

            $username = TuProyecto::unwantedCharacters($data_entity['nombre_usuario']);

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
            $userInstitution->codigo_institucion = $id_institution;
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
            $message = "Se creó la entidad: " . $data_entity['nombre_usuario'];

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
    public static function update($entity, $data_entity = [], $id_institution)
    {

        $user = Usuario::where('codigo_usuario', '=', $entity->codigo_usuario);
        $user->codigo_estado = Estado::getState('active');
        $user->nombre_usuario = $data_entity['nombre_usuario'];
        $user->biografia_usuario = $data_entity['biografia_usuario'];
        $user->codigo_ciudad = $data_entity['codigo_ciudad'];
        $user->tipo_usuario = Usuario::typeUser('entity');
        $user->imagen_usuario = Config::get('tuproyecto.no_image');
        $user->telefono_usuario = $data_entity['telefono_usuario'];
        $user->numero_whatsapp = $data_entity['numero_whatsapp'];
        $user->fecha_nacimiento_usuario = $data_entity['fecha_nacimiento_usuario'];

        if (!$user->nickname_usuario) {
            $username = TuProyecto::unwantedCharacters($data_user['nombre_usuario']);
            $usernickname= Usuario::validateNinckname(str_slug(str_limit($username, 16), ""));
            $user->nickname_usuario = $usernickname;
        }

        if($data_entity['identificacion_usuario'] != ''){

            // Validate User
            $validate_user= Usuario::join('core.usuario_institucion', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                ->where('identificacion_usuario', $data_entity['identificacion_usuario'])
                ->where('tipo_usuario', Usuario::typeUser('entity'))
                ->where('usuario_institucion.codigo_institucion', '=', $id_institution)
                ->first();

            if($validate_user instanceof Usuario) {

                Log::info(sprintf('%s:%s', 'LoadEntity siinova:update', 'Ya existe una empresa con esa identificacion'));
                $message = "Ya existe una entidad con esa identificación: {$data_entity['identificacion_usuario']}";

                /* retorna bool para validar si se actualiza usuario
                retorna el mensaje
                retorna null para que no dé error al intentar recuperar 3er elemento del array */

                return [false, $message, null];
            }

            $user->identificacion_usuario = $data_entity['identificacion_usuario'];
        }

        $user->save();

        //user Institution
        $user_institution = UsuarioInstitucion::where('codigo_usuario', '=', $entity->codigo_usuario);
        $user_institution->codigo_institucion = $id_institution;
        $user_institution->codigo_estado = Estado::getState('active');
        $user_institution->fecha_registro_usuario = date('Y-m-d');
        $user_institution->hora_registro_usuario = date('H:i:s');
        $user_institution->codigo_rol = Rol::getRoleId('user');
        $user_institution->save();

        // Entity
        $entity_update = Entidad::where('codigo_usuario', '=', $entity->codigo_usuario);
        $entity_update->fill($data_entity);
        $entity_update->codigo_usuario = $user->codigo_usuario;
        $entity_update->seg_codigo_usuario = $id_user;
        $entity_update->codigo_clase_empre_insti = $data_entity['codigo_clase_empre_insti'];
        $entity_update->codigo_tipo_identificacion = $data_entity['codigo_tipo_identificacion'];
        $entity_update->correo_contacto_entidad = $data_entity['correo_contacto'];

        $entity_update->save();

        //Data Entity
        $dataEntity = DatoEntidad::where('codigo_usuario_institucion', '=', $entity->codigo_usuario_institucion);
        $dataEntity->codigo_privacidad_contenido = PrivacidadContenido::getPrivacy('public');
        $dataEntity->codigo_estado = Estado::getState('active');
        $dataEntity->codigo_categoria_proyecto = $data_entity['codigo_categoria_proyecto'];

        $classEntrepreneurship = ClaseEmprendimientoInstitucion::find($entity_update->codigo_clase_empre_insti);
        if(!$classEntrepreneurship instanceof ClaseEmprendimientoInstitucion) {
            Log::critical('FATAL ERROR => No se encuentra ClaseEmprendimientoInstitucion');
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
        $message = "Se actualizó la entidad con código usuario: " . $entity->codigo_usuario;

        /* retorna bool para validar si se crea usuario
        retorna el mensaje
        retorna codigo_usuario de la entidad creada */
        return [true, $message, $entity->codigo_usuario];
    }
}
