{{-- views/project/create-edit.blade.php --}}
@extends('project.project')

@section('projects.content')

	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content" id="section-content">
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					<div class="x_title">
						<h2>Entidad</h2>
						<ul class="nav navbar-right panel_toolbox">
							<li>
								<a href="{{route('entidad.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
						<div class="clearfix"></div>
					</div>
					<div id="myTabContent" class="tab-content">
						<div role="project" class="tab-pane fade active in" id="tab_project" aria-labelledby="project-tab">
							<div class="well">
								{!! Form::open(array('route' => null,'id' => 'form-project', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Nombre de la entidad<span class="required">*</span></label>
											<input type="text" name="nombre_entidad" id="nombre_entidad" class="form-control" value="{{ isset($project) ? $project->nombre_entidad : '' }}" required>
										</div>
                    <div class="col-lg-2 col-md-4 col-sm-4 col-sm-offset-2  col-xs-12">
                      <br>
                      <div class="checkbox">
                        <label class="checkbox">
                          <input type="checkbox" name="entidad_apoyo_emprendimiento" {{ isset($project) ? $project->entidad_apoyo_emprendimiento ? 'checked' : '' : '' }} class="flat"> <strong>Entidad Aliada</strong>
                        </label>
                      </div>
                    </div>
									</div>
									<div class="row">
                    <div class="col-md-4 col-sm-4 col-xs-12">
                      <label>Tipo de Entidad <span class="required">*</span></label>
                      <select name="tipo_entidad" id="tipo_entidad" class="form-control" required>
                        <option value="">Seleccione...</option>
                        @foreach ($entityTypes as $key => $type)
                          <option value="{{ $key }}" {{ isset($project) ? $project->tipo_entidad == $key ? 'selected' : '' : '' }}>{{ $type }}</option>
                        @endforeach
                      </select>
                    </div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<div id="tipo-identificacion">
												{{-- Render input template id="tipo-identificacion-tpl" --}}
											</div>
										</div>
                    <div class="col-md-4 col-sm-4 col-xs-12">
                      <div id="numero-identificacion">
                        {{-- Render input template id="numero-identificacion-tpl" --}}
                      </div>
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-md-4 col-sm-4 col-xs-12">
                      <label>Ciudad<span class="required">*</span></label>
                      <select name="codigo_ciudad" id="codigo_ciudad" class="form-control" required>
                        <option value="">Seleccione...</option>
                        @foreach ($cities as $city)
                          <option value="{{ $city->key }}" {{ isset($project) ? $project->codigo_ciudad == $city->key ? 'selected' : '' : '' }}>{{ $city->value}}</option>
                        @endforeach
                      </select>
                    </div>
                    <div class="col-md-4 col-sm-4 col-xs-12">
                      <label>Telefono de contacto<span class="required">*</span></label>
                      <input type="text" class="form-control text-center spinner-quantity" name="telefono_usuario" id="telefono_usuario" value="{{ isset($project) ? $project->telefono_usuario ? $project->telefono_usuario : '' : '' }}"  required>
                    </div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<div id="url-external-section">
												<label>Página Web</label>
												<input type="text" name="url_externa_entidad" id="url_externa_entidad" class="form-control"  value="{{ isset($project) ? $project->url_externa_entidad : '' }}">
											</div>
										</div>
									</div>
                <div class="row">
                  <div class="col-md-4 col-sm-4 col-xs-12">
                    <label>Facebook</label>
                    <input type="text" class="form-control text-center spinner-quantity" name="facebook_entidad" id="facebook_entidad" value="{{ isset($project) ? $project->facebook_entidad ? $project->facebook_entidad : '' : '' }}">
                  </div>
                  <div class="col-md-4 col-sm-4 col-xs-12">
                    <label>Twitter</label>
                    <input type="text" class="form-control text-center spinner-quantity" name="twitter_entidad" id="twitter_entidad" value="{{ isset($project) ? $project->twitter_entidad ? $project->twitter_entidad : '' : '' }}">
                  </div>
                  <div class="col-md-4 col-sm-4 col-xs-12">
                    <label>Instagram</label>
                    <input type="text" class="form-control text-center spinner-quantity" name="instagram_entidad" id="instagram_entidad" value="{{ isset($project) ? $project->instagram_entidad ? $project->instagram_entidad : '' : '' }}">
                  </div>
                </div>
                <br>
                <div id="users-search-toggle" class="well">
                  <h6><b>Persona encargada </b></h6>
                  <hr>
                  {!! Form::open(array('route' => null, 'id' => 'form-user-project', 'class' => 'form-horizontal', 'data-parsley-validate' =>'')) !!}
                  <div class="row">
                    <div class="col-lg-4 col-md-4 col-sm-4 col-xs-12 form-group has-feedback">
                      <div class="control-group">
                        <div class="controls">
                          <label>Correo electrónico<span class="required">*</span></label>
                          <div class="input-prepend input-group">
                            <span class="add-on input-group-addon tp_input-group-addon" data-title="Buscador de usuarios" data-field="correo_electronico_filter_data"><i class="fa fa-search"></i></span>
                            <input type="email" name="correo_electronico" id="correo_electronico_filter_data" class="form-control correo_electronico_user" data-name="nombre_usuario_filter_data"/>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-lg-5 col-md-6 col-sm-5 col-xs-12">
                      <label>Nombre</label>
                      <input type="text" name="nombre_usuario" id="nombre_usuario_filter_data" class="form-control" readonly>
                    </div>
                    <div class="col-lg-3 col-md-2 col-sm-3 col-xs-12 tp_align-btn">
                      <button type="submit" class="btn btn-success btn-sm" data-field="correo_electronico_filter_data" title="Agregar usuario"><i class="fa fa-plus"></i></button>
                      <button type="button" class="btn btn-default btn-sm btn-create" data-title="Crear usuario" title="Crear usuario" data-project="{{ isset($project) ? $project->codigo_entidad : '' }}"> Crear</button>
                    </div>
                  </div>
                  {!! Form::close() !!}
                </div>
                <br>
									<div class="row">
										<div class="col-md-12">
											<label>Imagen <span class="required">*</span></label>
											<div class="x_panel">
												{{-- Content crop and uploader image --}}
												<div id="wrap-project-uploader-tocrop" class="content-area-crop-image">
													<div class="row __fx-main-content">
														<div class="col-xs-12 col-md-6 __fx-column">
															<h5 class="green">Ajustar la imagen:</h5>
															<div class="clearfix">
																<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
																<div id="uploader-project-image" class="uploader-article-img iuc__image-uploader">
																	<!-- Render image uploader -->
																</div>
															</div>
															<div id="image-crop-project" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
																<img id="img-project-tocrop" src="{{ isset($project) ? $project->imagen_entidad : '' }}" class="iuc__image-to-crop" />
															</div>
														</div>

														<div class="col-xs-12 col-md-6 __fx-column">
															<h5 class="green">Vista previa:</h5>
															<p class="">Tamaño real de la imagen (590px X 354px)</p>
															<div id="preview-article-img" class="iuc__content-image-preview" style="width:100%">
																<img id="project-preview-tocrop" src="" />
															</div>
														</div>
													</div>

													<input type="hidden" name="imagen_entidad" value="{{ isset($project) ? $project->imagen_entidad : '' }}" required>
													<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
												</div>
											</div>
										</div>
									</div>

									<div id="section-descriptions-project-content" class="tab-content">
										<div role="tabpanel" class="tab-pane fade active in" id="tab_description" aria-labelledby="home-tab">
											<div class="row">
												<div class="col-md-12 form-group">
													<label>Descripción <span class="required">*</span></label>
													<section id="description-project-editor">
														{{-- Render component pulse-editor --}}
														<input type="hidden" name="descripcion_entidad" value="{{ isset($project) ? $project->descripcion_entidad : '' }}" required>
													</section>
												</div>
											</div>
										</div>

									<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
										<button type="submit" class="btn btn-success btn-block">{{ (isset($project)) ? 'Editar' : 'Guardar' }}</button>
									</div>
								{!! Form::close() !!}
							</div>
						</div>



						<div role="users" class="tab-pane fade" id="tab_users" aria-labelledby="users-tab">
							<div class="x_content">
								<div id="project-user-filter-content" class="well">
									{!! Form::open(array('route' => null,'id' => 'project-user-filter', 'class' =>'form-horizontal')) !!}
										<div class="row">
											<div class="col-md-4 col-md-offset-2 col-sm-6 col-xs-12">
												<label>Correo electrónico</label>
												<input type="text" name="correo_electronico" id="channel_user_correo_electronico" class="form-control">
											</div>
											<div class="col-md-4 col-sm-6 col-xs-12">
												<label>Nombre</label>
												<input type="text" name="nombre_usuario" id="channel_user_nombre_usuario" class="form-control">
											</div>
										</div>
										<br>
										<div class="text-center">
											<button type="button" class="btn btn-primary btn-search"> Buscar</button>
											<button type="button" class="btn btn-default clean-filters"> Limpiar</button>
										</div>
									{!! Form::close() !!}
								</div>
							</div>
							<div class="row">
								<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
									<button type="button" class="btn btn-success btn-add"> Agregar</button>
									<div id="search-users-toggle">
										{{-- Render id=search-users-toggle-tpl --}}
									</div>
								</div>
							</div>
							<div id="wrapper-render-users">
								<div class="row">
									<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
										<!-- start userchannel -->
										<ul class="inline-list-grid">
											<li>
												<div class="wrap-result-count">
													{{-- Render browse result count template --}}
												</div>
											</li>
											<li>
												<div class="wrap-pagination">
													{{-- Render Pagination--}}
												</div>
											</li>
										</ul>

										<ul class="inline-list-grid">
											<li>
												<div class="wrap-result-count">
													{{-- Render browse result count template --}}
												</div>
											</li>
											<li>
												<div class="wrap-pagination">
													{{-- Render Pagination--}}
												</div>
											</li>
										</ul>
										<!-- end userchannel -->
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	{{-- template tipo identificacion --}}
	<script type="text/template" id="tipo-identificacion-tpl">
		<div id="tipo-identificacion-section">
			<label>Tipo de identificación<span class="required">*</span></label>
			<select name="codigo_tipo_identificacion" id="codigo_tipo_identificacion" class="form-control" required>
				<option value="">Seleccione...</option>
				@foreach ($identificationType as $value)
					<option value="{{ $value->codigo_tipo_identificacion }}" {{ isset($project) ? $value->codigo_tipo_identificacion == $project->codigo_tipo_identificacion ? 'selected' : '' : '' }}>{{ $value->nombre_tipo_identificacion }}</option>
				@endforeach
			</select>
		</div>
	</script>

    {{-- template numero identificacion --}}
    <script type="text/template" id="numero-identificacion-tpl">
      <div id="numero-identificacion-section">
        <label>Numero identificacion<span class="required">*</span></label>
        <input type="text" class="form-control text-center spinner-quantity" name="identificacion_usuario" id="identificacion_usuario" value="{{ isset($project) ? $project->identificiacion_usuario ? $project->identificacion_usuario : '' : '' }}"  required>
      </div>
    </script>
@stop
