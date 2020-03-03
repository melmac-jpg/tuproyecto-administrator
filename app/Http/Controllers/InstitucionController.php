<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Param\Institucion, App\Models\Core\Estado, App\Models\Param\TipoInstitucion, App\Models\Param\RedSocial, App\Models\Param\Meta, App\Models\Core\Adjunto, App\Models\Param\ParametroInstitucion, App\Models\Param\MetaInstitucion, App\Models\Param\ParametroModulo, App\Models\Param\VisibilidadInstitucion, App\Models\Param\RedSocialInsti;
use Datatables, DB, Log, Lang;

class InstitucionController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if ($request->ajax()) {
            return Datatables::of( Institucion::getInstitutions( $request->all() ) )->make(true);
        }

        return view('institution.index');
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        $institutionType = TipoInstitucion::all();    
        $institution = null;

        return view('institution.create-edit', compact('institutionType', 'institution'));
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        if ($request->ajax()) 
        
        {
            DB::beginTransaction();
            try {
                $institution = new Institucion();
                $institution->codigo_tipo_institucion = $request->codigo_tipo_institucion;
                $institution->nombre_institucion = $request->nombre_institucion;
                $institution->slug_institucion = $request->slug_institucion;
                $institution->url_institucion = $request->url_institucion;
                $institution->descripcion_institucion = $request->descripcion_institucion;
                $institution->twitter_institucion = $request->twitter_institucion;
                $institution->widget_twitter = $request->widget_twitter_institucion;
                $institution->sigla_institucion = $request->sigla_institucion;
                $institution->privacidad_institucion = $request->privacidad_institucion == 0 ? true : false;
                $institution->facebook_api_key = $request->facebook_api_key_institucion;
                $institution->linkedin_api_key = $request->linkedin_api_key_institucion;
                $institution->twitter_api_key = $request->twitter_api_key_institucion;
                $institution->twitter_secret_key = $request->twitter_secret_key_institucion;
                $institution->google_analytics = $request->google_analytics_institucion;
                $institution->codigo_estado_inicial = $request->estado_inicial_institucion;
                $institution->validacion_correo = $request->validacion_identificacion_institucion == 0 ? true : false;
                $institution->contacto_institucion = $request->contacto_institucion;
                $institution->texto_registro_institucion = $request->texto_registro_institucion;
                $institution->contenido_registro_institucion = $request->contenido_registro_institucion;
                $institution->boton_registro_institucion = $request->boton_registro_institucion;
                $institution->social_login_institucion = $request->social_login_institucion == 0 ? true : false;
                $institution->tipo_registro_institucion = $request->tipo_registro_institucion == 0 ? true : false;
                $institution->home = $request->home_institucion;
                $institution->video_institucion = $request->video_institucion;
                $institution->correo_envio_notificaciones = $request->correo_notificaciones_institucion;
                $institution->carrousel_institucion = $request->carrousel_institucion == 0 ? true : false;
                $institution->revision_productos_marketplace = $request->revision_productos_marketplace_institucion == 0 ? true : false;
                $institution->identificacion_registro = $request->identificacion_registro_institucion == 0 ? true : false;
                $institution->modelo_negocio_institucion = $request->modelo_negocio_institucion == 0 ? true : false;
                $institution->url_admin_institucion = $request->url_admin_institucion;
                $institution->personalizacion_landing = $request->personalizacion_landing_institucion == 0 ? true : false;
                $institution->fuentes_personalizadas = $request->fuentes_personalizadas_institucion == 0 ? true : false;
                $institution->contador_articulos_pendientes = $request->contador_articulos_pendientes_institucion == 0 ? true : false;
                $institution->url_helpdesk_institucion = $request->url_helpdesk_institucion;
                $institution->clave_sitio_captcha = $request->clave_sitio_captcha_institucion;
                $institution->clave_secreta_captcha = $request->clave_secreta_captcha_institucion;
                $institution->codigo_userguiding = $request->codigo_userguiding_institucion;
                $institution->facebook_secret_key = $request->facebook_secret_key_institucion;
                $institution->linkedin_secret_key = $request->linkedin_secret_key_institucion;
                $institution->pasos_complementarios_registro = $request->pasos_complementarios_registro_institucion == 0 ? true : false;
                $institution->visibilidad_info_vendedor = $request->visibilidad_info_vendedor_institucion == 0 ? true : false;
                $institution->datos_complementarios = $request->datos_complementarios_institucion == 0 ? true : false;
                $institution->raiz_comunidad = $request->raiz_comunidad_institucion == 0 ? true : false;
                $institution->recomendaciones_marketplace = $request->recomendaciones_marketplace_institucion;
                $institution->pasos_compra = $request->pasos_compra_institucion == 0 ? true : false;
                $institution->contenido_usuario = $request->contenido_usuario_institucion == 0 ? true : false;
                $institution->solicitud_directa_mentoria = $request->solicitud_directa_mentoria_institucion == 0 ? true : false;
                $institution->certificado_evento = $request->certificado_evento_institucion == 0 ? true : false;
                $institution->validacion_identificacion = $request->validacion_identificacion_institucion;
                $institution->marketplace_entidad = $request->marketplace_entidad_institucion == 0 ? true : false;
                $institution->marketplace_servicios = $request->marketplace_servicios_institucion == 0 ? true : false;
                $institution->save();

                // Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => 'La institucion ha sido creada correctamente!!', 'codigo_institucion' => $institution->codigo_institucion, 'codigo_estado' => $institution->codigo_estado, 'redirect' => true]);
            } catch (\Exception $e) {
                DB::rollback();
				Log::error(sprintf('%s:%s', 'InstitucionController:insert', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
            }
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, $id)
    {
        if ($request->ajax()) {
            $institution = Institucion::find($id);

            if (!$institution instanceof Institucion) {
                abort(404);
            }

            $typeParameters = Institucion::generalParametersInstitution('homepage');
            $typeParametersPlataform = Institucion::generalParametersInstitution('plataforma');

            $response = Institucion::buildGeneralDatesInstitution($institution, $typeParameters, $typeParametersPlataform);

            return response()->json($response);
        }
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        if(!is_numeric($id)) {
            Log::error(sprintf('%s:%s', 'InstitucionController:edit', 'Error: not numeric ID'));
            abort(404,'Error: not numeric ID') ;
        }

        $institution = Institucion::find($id);
        $home = Institucion::getHomeInstitution($institution->home);
        $type_institution = TipoInstitucion::find($institution->codigo_tipo_institucion);
        $parametersInstitution = Institucion::generalParametersInstitution('homepage');
        $socialNetwork = RedSocial::all();
        $meta = Meta::all();

        return view('institution.create-edit', compact('type_institution', 'institution', 'home', 'parametersInstitution', 'socialNetwork', 'meta'));
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        if ($request->ajax()) {
            DB::beginTransaction();
            try {
                $institution = Institucion::find($request->codigo_institucion);

                if(!$institution instanceof Institucion) {
                    abort(404);
                }

                if ($request->has('update')) {
                    if ($request->has('tab')) {
                        switch ($request->tab) {
                            case 'home':
                                $institution->codigo_tipo_institucion = $request->codigo_tipo_institucion;
                                $institution->nombre_institucion = $request->nombre_institucion;
                                $institution->slug_institucion = $request->slug_institucion;
                                $institution->url_institucion = $request->url_institucion;
                                $institution->descripcion_institucion = $request->descripcion_institucion;
                                $institution->twitter_institucion = $request->twitter_institucion;
                                $institution->widget_twitter = $request->widget_twitter_institucion;
                                $institution->sigla_institucion = $request->sigla_institucion;
                                $institution->privacidad_institucion = $request->privacidad_institucion == 0 ? true : false;
                                $institution->facebook_api_key = $request->facebook_api_key_institucion;
                                $institution->linkedin_api_key = $request->linkedin_api_key_institucion;
                                $institution->twitter_api_key = $request->twitter_api_key_institucion;
                                $institution->twitter_secret_key = $request->twitter_secret_key_institucion;
                                $institution->google_analytics = $request->google_analytics_institucion;
                                $institution->codigo_estado_inicial = $request->estado_inicial_institucion;
                                $institution->validacion_correo = $request->validacion_identificacion_institucion == 0 ? true : false;
                                $institution->contacto_institucion = $request->contacto_institucion;
                                $institution->texto_registro_institucion = $request->texto_registro_institucion;
                                $institution->contenido_registro_institucion = $request->contenido_registro_institucion;
                                $institution->boton_registro_institucion = $request->boton_registro_institucion;
                                $institution->social_login_institucion = $request->social_login_institucion == 0 ? true : false;
                                $institution->tipo_registro_institucion = $request->tipo_registro_institucion == 0 ? true : false;
                                $institution->home = $request->home_institucion;
                                $institution->video_institucion = $request->video_institucion;
                                $institution->correo_envio_notificaciones = $request->correo_notificaciones_institucion;
                                $institution->carrousel_institucion = $request->carrousel_institucion == 0 ? true : false;
                                $institution->revision_productos_marketplace = $request->revision_productos_marketplace_institucion == 0 ? true : false;
                                $institution->identificacion_registro = $request->identificacion_registro_institucion == 0 ? true : false;
                                $institution->modelo_negocio_institucion = $request->modelo_negocio_institucion == 0 ? true : false;
                                $institution->url_admin_institucion = $request->url_admin_institucion;
                                $institution->personalizacion_landing = $request->personalizacion_landing_institucion == 0 ? true : false;
                                $institution->fuentes_personalizadas = $request->fuentes_personalizadas_institucion == 0 ? true : false;
                                $institution->contador_articulos_pendientes = $request->contador_articulos_pendientes_institucion == 0 ? true : false;
                                $institution->url_helpdesk_institucion = $request->url_helpdesk_institucion;
                                $institution->clave_sitio_captcha = $request->clave_sitio_captcha_institucion;
                                $institution->clave_secreta_captcha = $request->clave_secreta_captcha_institucion;
                                $institution->codigo_userguiding = $request->codigo_userguiding_institucion;
                                $institution->facebook_secret_key = $request->facebook_secret_key_institucion;
                                $institution->linkedin_secret_key = $request->linkedin_secret_key_institucion;
                                $institution->pasos_complementarios_registro = $request->pasos_complementarios_registro_institucion == 0 ? true : false;
                                $institution->visibilidad_info_vendedor = $request->visibilidad_info_vendedor_institucion == 0 ? true : false;
                                $institution->datos_complementarios = $request->datos_complementarios_institucion == 0 ? true : false;
                                $institution->raiz_comunidad = $request->raiz_comunidad_institucion == 0 ? true : false;
                                $institution->recomendaciones_marketplace = $request->recomendaciones_marketplace_institucion;
                                $institution->pasos_compra = $request->pasos_compra_institucion == 0 ? true : false;
                                $institution->contenido_usuario = $request->contenido_usuario_institucion == 0 ? true : false;
                                $institution->solicitud_directa_mentoria = $request->solicitud_directa_mentoria_institucion == 0 ? true : false;
                                $institution->certificado_evento = $request->certificado_evento_institucion == 0 ? true : false;
                                $institution->validacion_identificacion = $request->validacion_identificacion_institucion;
                                $institution->marketplace_entidad = $request->marketplace_entidad_institucion == 0 ? true : false;
                                $institution->marketplace_servicios = $request->marketplace_servicios_institucion == 0 ? true : false;
                                $institution->recomendaciones_marketplace = $request->recomendaciones_marketplace;
                                $institution->save();
                            break;
                            case 'homepage':
                                if ($request->has('parameters')) {
                                    foreach ($request->parameters as $item) {
                                        $explParameter = explode("-", $item);
                                        $explValue = explode(":", $item); 
                                        $parameter = $explParameter[1];

                                        if (isset($explValue[1]) && $explValue[1] != '') {
                                            $paramInstitution = ParametroInstitucion::where('codigo_institucion', '=', $request->codigo_institucion)->where('codigo_parametro', '=', $parameter)->first();
                                           
                                            if (!$paramInstitution instanceof ParametroInstitucion) {
                                                $newparamInstitution = new ParametroInstitucion();
                                                $newparamInstitution->codigo_institucion = $request->institucion;
                                                $newparamInstitution->codigo_parametro = $parameter;
                                                $newparamInstitution->codigo_estado = Estado::getState('active');
                                                $newparamInstitution->valor_parametro = $explValue[1];
                                                $newparamInstitution->save();
                                            } else {
                                                ParametroInstitucion::where('codigo_institucion', '=', $request->codigo_institucion)
                                                    ->where('codigo_parametro', '=', $parameter)
                                                    ->update(['valor_parametro' => $explValue[1], 'codigo_estado' => Estado::getState('active')]);
                                            }
                                        }
                                    }
                                }

                                if ($request->has('social')) {
                                    foreach ($request->social as $item) {
                                        $explCodeSocial = explode("-", $item);
                                        $explValueSocial = explode(":", $item);
                                        $codeSocial = $explCodeSocial[1];
                                        $valueSocial = $explValueSocial[1];
                                        
                                        if (isset($valueSocial) && $valueSocial != '') {
                                            $redSocialInsti = RedSocialInsti::where('codigo_institucion', '=', $request->codigo_institucion)->where('codigo_red_social', '=', $codeSocial)->first();

                                            if (!$redSocialInsti instanceof RedSocialInsti) {
                                                $newRedSocialInsti = new RedSocialInsti();
                                                $newRedSocialInsti->codigo_institucion = $request->codigo_institucion;
                                                $newRedSocialInsti->codigo_red_social = $codeSocial;
                                                $newRedSocialInsti->valor_red_social_institucion = $valueSocial;
                                                $newRedSocialInsti->save();
                                            } else {
                                                RedSocialInsti::where('codigo_institucion', '=', $request->codigo_institucion)
                                                ->where('codigo_red_social', '=', $codeSocial)
                                                ->update(['valor_red_social_institucion' => $valueSocial]);
                                            }
                                        }
                                        
                                    }
                                }
                            break;

                        }
                    }
                }

                // Commit Transaction
				DB::commit();
				return response()->json(['success' => true, 'message' => 'La institucion ha sido editada correctamente!!', 'codigo_institucion' => $institution->codigo_institucion, 'codigo_estado' => $institution->codigo_estado]);
            } catch(\Exception $e) {
                DB::rollback();
				Log::error(sprintf('%s:%s', 'InstitucionController:update', $e->getMessage()));
				return response()->json(['success' => false, 'errors' => trans('app.exception')]);
            }
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }

    public function upload(Request $request) {
        if ($request->ajax()) {
            if ($request->hasFile('file')) {
                try {
                    $file = $request->file('file');
                    $request->has('codigo_institucion') ? $institucion_code = $request->codigo_institucion : $institucion_code = null;

                    if (isset($institucion_code)) {
                        
                        $institucion = Institucion::find($institucion_code);
                        if (!$institucion instanceof Institucion) {
                            abort(404);
                        }

                        $response = Adjunto::uploadInstitutionAttachment($file->getRealPath(), $file->getClientOriginalName(), $institucion_code, $institucion->nombre_institucion, 'images'); 


                        if ($request->has('type')) {
                            switch ($request->type) {
                                case 'logo':
                                    $institucion->logo_institucion = $response->file_path;
                                break;
                                case 'logoMail':
                                    $institucion->imagen_notificacion_mail = $response->file_path;
                                default;
                                case 'imageAdmin':
                                    $institucion->logo_admin_institucion = $response->file_path;
                                break;
                                case 'imageReport':
                                    $institucion->logo_reporte_institucion = $response->file_path;
                                break;
                                case 'imageLogoHeader':
                                    if (!$request->has('codigo_parametro')) {
                                        Log::error('No existe el codigo del parametro');
                                        return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
                                    }

                                    $parametrosInstitucion = ParametroInstitucion::where('codigo_institucion', '=', $institucion_code)->where('codigo_parametro', '=', $request->codigo_parametro)->first();
                                    
                                    if ($parametrosInstitucion instanceof ParametroInstitucion) {
                                        $parametrosInstitucion->codigo_estado = Estado::getState('active');
                                        $parametrosInstitucion->valor_parametro = $response->file_path;
                                        $parametrosInstitucion->save();
                                    } else {
                                        $newparametrosInstitucion = new ParametroInstitucion();
                                        $newparametrosInstitucion->codigo_institucion = $institucion->codigo_institucion;
                                        $newparametrosInstitucion->codigo_parametro = $request->codigo_parametro;
                                        $newparametrosInstitucion->valor_parametro = $response->file_path;
                                        $newparametrosInstitucion->codigo_estado = Estado::getState('active');

                                        $newparametrosInstitucion->save();
                                    }

                                break;
                                case 'imageMeta':
                                    if (!$request->has('codigo_meta')) {
                                        Log::error('No existe el codigo de Meta');
                                        return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
                                    }

                                    $metaInstitucion = MetaInstitucion::where('codigo_institucion', '=', $institucion_code)->where('codigo_meta', '=', $request->codigo_meta)->first();

                                    if ($metaInstitucion instanceof MetaInstitucion) {
                                        $metaInstitucion->codigo_estado = Estado::getState('active');
                                        $metaInstitucion->valor_meta_institucion = $response->file_path;
                                        $metaInstitucion->save();
                                    } else {
                                        $newMetaInstitucion = new MetaInstitucion();
                                        $newMetaInstitucion->codigo_institucion = $institucion->codigo_institucion;
                                        $newMetaInstitucion->codigo_meta = $request->codigo_meta;
                                        $newMetaInstitucion->codigo_estado = Estado::getState('active');
                                        $newMetaInstitucion->valor_meta_institucion = $response->file_path;

                                        $newMetaInstitucion->save();
                                    }

                                break;
                                case 'imageModule':
                                    if (!$request->has('codigo_modulo')) {
                                        Log::error('No existe el codigo del Modulo');
                                        return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
                                    }
                                    
                                    if (!$request->has('codigo_parametro')) {
                                        Log::error('No existe el codigo del Parametro');
                                        return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
                                    }

                                    $parametroModuloInstitucion = ParametroModulo::where('codigo_institucion', '=', $institucion_code)->where('codigo_modulo', '=', $request->codigo_modulo)->first();

                                    if ($parametroModuloInstitucion instanceof ParametroModulo) {
                                        $parametroModuloInstitucion->valor_parametro_modulo = $response->file_path;
                                        $parametroModuloInstitucion->save();
                                    } else {
                                        $visibiliadInstitucion = new VisibilidadInstitucion();
                                        $visibiliadInstitucion->codigo_institucion = $institucion_code;
                                        $visibiliadInstitucion->codigo_modulo = $request->codigo_modulo;
                                        $visibiliadInstitucion->codigo_estado = Estado::getState('active');
                                        $visibiliadInstitucion->valor_visibilidad_institucion = TRUE;
                                        $visibiliadInstitucion->save();

                                        $newParametroModuloInstitucion = new ParametroModulo();
                                        $newParametroModuloInstitucion->codigo_institucion = $institucion_code;
                                        $newParametroModuloInstitucion->codigo_modulo = $request->codigo_modulo;
                                        $newParametroModuloInstitucion->codigo_parametro = $request->codigo_parametro;
                                        $newParametroModuloInstitucion->codigo_estado = Estado::getState('active');
                                        $newParametroModuloInstitucion->valor_parametro_modulo = $response->file_path;

                                        $newParametroModuloInstitucion->save();
                                    }
                                break;
                                case 'homepage':
                                    dd($request->all());
                                break;
                            }
                        }
                       
                        $institucion->save();

                        return response()->json(['success' => true, 'message' => 'Institucion editada correctamente', 'file_path' => $response->file_path]);
                    } else {
                        abort(404);
                    }
                    
                } catch (\Exception $e) {
                    Log::error($e->getMessage());
                    return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
                }
            }
        }
    }

    public function viewAttachment(Request $request) {
        if ($request->ajax()) {
            
            $institucion = Institucion::find($request->codigo_institucion);
            $request->has('codigo_parametro') ? $parametro = $request->codigo_parametro : $parametro = null;
            $request->has('codigo_meta') ? $meta = $request->codigo_meta : $meta = null;
            $request->has('codigo_modulo') ? $modulo = $request->codigo_modulo : $modulo = null;
            $request->has('codigo_parametro') ? $parametro = $request->codigo_parametro : $parametro = null;

            if (!$institucion instanceof Institucion) {
                abort(404);
            }

            return response()->json(Adjunto::buildAttachmentInstitution($institucion, $request->type, $parametro, $meta, $modulo, $parametro));
        }
    }

    public function deleteAttachment(Request $request) {
        if ($request->ajax()) {
            if ($request->has('codigo_institucion')) {
                $institucion = Institucion::find($request->codigo_institucion);

                if (!$institucion instanceof Institucion) {
                    abort(404);
                }

                if ($request->has('type')) {
                    switch ($request->type) {
                        case 'logo':
                            $institucion->logo_institucion = null;
                        break;

                        case 'logoMail':
                            $institucion->imagen_notificacion_mail = null;
                        break;
                        case 'imageAdmin':
                            $institucion->logo_admin_institucion = null;
                        break;
                        case 'imageReport':
                            $institucion->logo_reporte_institucion = null;
                        break;
                        case 'imageLogoHeader':
                            $parametrosInstitucion = ParametroInstitucion::where('codigo_institucion', '=', $request->codigo_institucion)->where('codigo_parametro', '=', $request->codigo_parametro)->where('codigo_estado', '=', Estado::getState('active'))->first();

                            if ($parametrosInstitucion instanceof ParametroInstitucion) {
                                $parametrosInstitucion->codigo_estado = Estado::getState('inactive');
                                $parametrosInstitucion->save();
                            }
                        break;
                        case 'imageMeta':
                            MetaInstitucion::where('codigo_institucion', '=', $request->codigo_institucion)
                                            ->where('codigo_meta', '=', $request->codigo_meta)
                                            ->update(['codigo_estado' => Estado::getState('inactive')]);
                        break;
                    }

                    $institucion->save();

                    return response()->json(['success' => true, 'message' => 'Institucion editada correctamente', 'codigo_institucion' => $institucion->codigo_institucion]);
                }
            }
        }
    }
}
