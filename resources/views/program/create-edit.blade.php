{{-- views/program/create-edit.blade.php --}}
@extends('program.program')

@section('program.content')

	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content" id="section-content">
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					@if(isset($program))
					<div class="x_title title">
						<ul class="nav navbar-right panel_toolbox">
							<li>
								<a href="{{ route('convocatoria.index') }}"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
					</div>
					<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
						<li role="presentation" class="active"><a href="#tab_program" id="home-tab" role="tab" data-toggle="tab" aria-expanded="true">Convocatoria</a>
						</li>
						<li role="presentation"><a href="#tab_phases" role="tab" id="profile-tab" data-toggle="tab" aria-expanded="false">Fases</a>
						</li>
						@if( Auth::user()->ability('super-admin,admin', 'view,create,remove', ['module'  => '/contenidocanal']) )
	                        <li role="channel"><a href="#tab_channels" role="tab" id="profile-tab" data-toggle="tab" aria-expanded="false">Canales</a>
	                        </li>
						@endif
					</ul>
					@else
					<div class="x_title">
						<h2>Convocatoria</h2>
						<ul class="nav navbar-right panel_toolbox">
							<li>
								<a href="{{route('convocatoria.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
						<div class="clearfix"></div>
					</div>
					@endif
					<div id="myTabContent" class="tab-content">
						<div role="tabpanel" class="tab-pane fade active in" id="tab_program" aria-labelledby="home-tab">
							<div class="well">
								{!! Form::open(array('route' => null,'id' => 'form-program', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Título <span class="required">*</span></label>
											<input type="text" name="nombre_convocatoria" id="nombre_convocatoria" class="form-control" value="{{ isset($program) ? $program->nombre_convocatoria : '' }}" required>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Orientación <span class="required">*</span></label>
											<select name="codigo_orientacion_convocatoria" id="codigo_orientacion_convocatoria" class="form-control" required>
												<option value="">Seleccione...</option>
												@foreach ($programOrentation as $value)
													<option value="{{ $value->codigo_orientacion_convocatoria }}" {{ isset($program) ? $value->codigo_orientacion_convocatoria == $program->codigo_orientacion_convocatoria ? 'selected' : '' : '' }}>{{ $value->nombre_orientacion_convocatoria }}</option>
												@endforeach
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Categoría</label>
											<select name="codigo_cat_proceso_insti" id="codigo_cat_proceso_insti" class="form-control">
												<option value="">Seleccione...</option>
												@foreach ($processCategory as $value)
													<option value="{{ $value->codigo_cat_proceso_insti }}" {{ isset($program) ? $value->codigo_cat_proceso_insti == $program->codigo_cat_proceso_insti ? 'selected' : ''
														: '' }} >{{ $value->nombre_categoria_proceso }}</option>
												@endforeach
												</select>
										</div>
									</div>
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Privacidad <span class="required">*</span></label>
											<select name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control">
												<option value="">Seleccione...</option>
												@foreach ($privacyContent as $value)
													<option value="{{ $value->id }}" {{ isset($program) ?  $program->codigo_privacidad_contenido == $value->id ? 'selected' :  '' : $value->id == App\Models\Core\PrivacidadContenido::getPrivacy('public') ? 'selected' : '' }}>{{ $value->text }}</option>
												@endforeach
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Texto botón </label><small> por defecto 'participa'</small>
											<input type="text" name="texto_boton" id="texto_boton" class="form-control"  value="{{ isset($program) ? $program->texto_boton : '' }}" >
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Tiempo espera </label>
											<input type="number" class="form-control text-center spinner-quantity" name="tiempo_espera_nueva_aplicacion" id="tiempo_espera_nueva_aplicacion" value="{{ isset($program) ? $program->tiempo_espera_nueva_aplicacion ? $program->tiempo_espera_nueva_aplicacion : 0 : 0 }}" min="0">
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Fecha cierre <span class="required">*</span></label>
											<input type="text" name="fecha_cierre_convocatoria" id="fecha_cierre_convocatoria" class="form-control datepicker"  data-inputmask="'mask':'9999-99-99'" value="{{ isset($program) ? $program->fecha_cierre_convocatoria : '' }}" required>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Tipo <span class="required">*</span></label>
											<select name="tipo_convocatoria" id="tipo_convocatoria" class="form-control" required>
												<option value="">Seleccione...</option>
												@foreach ($types as $key => $type)
													<option value="{{ $key }}" {{ isset($program) ? $program->tipo_convocatoria == $key ? 'selected' : '' : '' }}>{{ $type }}</option>
												@endforeach
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<div id="survey-program">
												{{-- Render select template id="survey-program-tpl" --}}
											</div>
											<div id="url-external-program">
												{{-- Render input template id="url-external-program-tpl" --}}
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-lg-2 col-md-4 col-sm-4 col-xs-12">
											<br>
											<div class="checkbox-inline">
												<label class="checkbox-inline">
													<input type="checkbox" name="permanente_convocatoria" {{ isset($program) ? $program->permanente_convocatoria ? 'checked' : '' : '' }} class="flat"> <strong>Permanente</strong>
												</label>
											</div>
										</div>
										<div class="col-lg-2 col-md-4 col-sm-4 col-xs-12">
											<br>
											<div class="checkbox-inline">
												<label class="checkbox-inline">
													<input type="checkbox" name="evaluacion_convocatoria" class="flat" {{ isset($program) ? $program->evaluacion_convocatoria ? 'checked' : '' : '' }}> <strong>Evaluación</strong>
												</label>
											</div>
										</div>
										@if(Auth::user()->hasRole('super-admin'))
											<div class="col-lg-3 col-md-4 col-sm-4 col-xs-12">
												<br>
												<div class="checkbox-inline">
													<label class="checkbox-inline">
														<input type="checkbox" name="visualizacion_usuario" class="flat" {{ isset($program) ? $program->visualizacion_usuario ? 'checked' : '' : 'checked' }}> <strong>Visualización usuario</strong>
													</label>
												</div>
											</div>
										@endif
									</div>
									<br>
									<div class="row">
										<div class="col-md-12 col-xs-12">
											<label>Resumen <span class="required">*</span></label>
											<textarea name="resumen_convocatoria" id="resumen_convocatoria" class="form-control" data-parsley-maxlength="300" value="{{ isset($program) ? $program->resumen_convocatoria : '' }}" required>{{ isset($program) ? $program->resumen_convocatoria : '' }}</textarea>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label>Imagen <span class="required">*</span></label>
											<div class="x_panel">
												{{-- Content crop and uploader image --}}
												<div id="wrap-program-uploader-tocrop" class="content-area-crop-image">
													<div class="row __fx-main-content">
														<div class="col-xs-12 col-md-6 __fx-column">
															<h5 class="green">Ajustar la imagen:</h5>
															<div class="clearfix">
																<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
																<div id="uploader-program-image" class="uploader-article-img iuc__image-uploader">
																	<!-- Render image uploader -->
																</div>
															</div>
															<div id="image-crop-program" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
																<img id="img-program-tocrop" src="{{ isset($program) ? $program->imagen_convocatoria : '' }}" class="iuc__image-to-crop" />
															</div>
														</div>

														<div class="col-xs-12 col-md-6 __fx-column">
															<h5 class="green">Vista previa:</h5>
															<p class="">Tamaño real de la imagen (590px X 354px)</p>
															<div id="preview-article-img" class="iuc__content-image-preview" style="width:100%">
																<img id="program-preview-tocrop" src="" />
															</div>
														</div>
													</div>

													<input type="hidden" name="imagen_convocatoria" value="{{ isset($program) ? $program->imagen_convocatoria : '' }}" required>
													<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
												</div>
											</div>
										</div>
									</div>
									<ul id="descriptions-program" class="nav nav-tabs bar_tabs" role="tablist">
										<li role="presentation" class="active"><a href="#tab_description" id="home-tab" role="tab" data-toggle="tab" aria-expanded="true">Descripción</a>
										</li>
										<li role="presentation"><a href="#tab_terms" role="tab" id="profile-tab" data-toggle="tab" aria-expanded="false">Términos</a>
										</li>
										<li role="presentation"><a href="#tab_acceptance-terms" role="tab" id="profile-tab" data-toggle="tab" aria-expanded="false">Aceptación de términos</a>
										</li>
										<li role="presentation"><a href="#tab_policies" role="tab" id="profile-tab" data-toggle="tab" aria-expanded="false">Políticas</a>
										</li>
									</ul>
									<div id="section-descriptions-program-content" class="tab-content">
										<div role="tabpanel" class="tab-pane fade active in" id="tab_description" aria-labelledby="home-tab">
											<div class="row">
												<div class="col-md-12 form-group">
													<label>Descripción <span class="required">*</span></label>
													<section id="description-program-editor">
														{{-- Render component pulse-editor --}}
														<input type="hidden" name="descripcion_convocatoria" value="{{ isset($program) ? $program->descripcion_convocatoria : '' }}" required>
													</section>
												</div>
											</div>
										</div>
										<div role="tabpanel" class="tab-pane fade" id="tab_terms" aria-labelledby="home-tab">
											<div class="row">
												<div class="col-md-12 form-group">
													<label>Términos</label>
													<section id="terms-program-editor">
														{{-- Render component pulse-editor --}}
														<input type="hidden" name="terminos_convocatoria" value="{{ isset($program) ? $program->terminos_convocatoria : '' }}">
													</section>
												</div>
											</div>
										</div>
										<div role="tabpanel" class="tab-pane fade" id="tab_acceptance-terms" aria-labelledby="home-tab">
											<div class="row">
												<div class="col-md-12 form-group">
													<label>Aceptación términos</label>
													<section id="content-acceptance-terms-editor">
														{{-- Render component pulse-editor --}}
														<input type="hidden" name="contenido_aceptacion_terminos" value="{{ isset($program) ? $program->contenido_aceptacion_terminos : '' }}">
													</section>
												</div>
											</div>
										</div>
										<div role="tabpanel" class="tab-pane fade" id="tab_policies" aria-labelledby="home-tab">
											<div class="row">
												<div class="col-md-12 form-group">
													<label>Políticas</label>
													<section id="policies-program-editor">
														{{-- Render component pulse-editor --}}
														<input type="hidden" name="politicas_convocatoria" value="{{ isset($program) ? $program->politicas_convocatoria : '' }}">
													</section>
												</div>
											</div>
										</div>
									</div>
									<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
										<button type="submit" class="btn btn-success btn-block">{{ (isset($program)) ? 'Editar' : 'Guardar' }}</button>
									</div>
								{!! Form::close() !!}
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_phases" aria-labelledby="profile-tab">
							<div id="wrapper-render-phases">
								<div class="row">
									<div class="col-xs-12">
										<div class="form-group">
											<!-- Table program phases -->
											<fieldset class="well panel-section-form" name="fields_themes_course" id="fields_themes_course">
												<div class="form-group">
													<div class="row">
														<div class="col-md-12 col-xs-12" >
															<div class="x_panel">
																<div class="text-center">
																	<button id="add-program-phase" class="btn btn-primary"><i class="fa fa-plus"></i> Agregar</button>
																</div>
																<br>
																<div class="dd" id="nestable">
															    	<ol class="dd-list">
																		{{-- Render list phases id::item-phases-tpl --}}
															    	</ol>
																</div>
															</div>
														</div>
													</div>
												</div>
											</fieldset>
											<!-- end Table program phases -->
										</div>
									</div>
								</div>
							</div>
						</div>
						@if( Auth::user()->ability('super-admin,admin', 'view,create,remove', ['module'  => '/contenidocanal']) )
							<div role="tabpanel" class="tab-pane fade" id="tab_channels" aria-labelledby="profile-tab">
								<div id="section-channel-content">
									{{-- Tempalete id=multiselect-channel-content-tpl --}}
								</div>
							</div>
						@endif
					</div>
				</div>
			</div>
		</div>
	</div>

	{{-- template url external program --}}
	<script type="text/template" id="url-external-program-tpl">
		<div id="url-external-section">
			<label>Url externa <span class="required">*</span></label>
			<input type="text" name="url_externa_convocatoria" id="url_externa_convocatoria" class="form-control"  value="{{ isset($program) ? $program->url_externa_convocatoria : '' }}" required>
		</div>
	</script>

	{{-- template survey program --}}
	<script  type="text/template" id="survey-program-tpl">
		<div id="survey-section">
			<label>Encuesta <span class="required">*</span></label>
			<select name="codigo_encuesta" id="codigo_encuesta" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull(Route.route('formulario.index'))%>" data-placeholder="Seleccione..." placeholder="Seleccione..." data-initial-value="{{ isset($program) ? $program->codigo_encuesta : '' }}" style="width: 100%" value="{{ isset($program) ? $program->codigo_encuesta : '' }}" data-param="{{ isset($program) ? $program->codigo_encuesta : '' }}" required>
			</select>
		</div>
	</script>

	{{-- section form program phases --}}
	<script type="text/template" id="form-modal-tpl">
		<div class="row">
			<div class="col-xs-12">
				<div class="form-group">
					<div class="row">
						<div class="col-md-12 col-xs-12" >
							<div class="x_panel">
								<form id="form-modal-all">
									<div class="row">
										<div class="col-md-4 col-sm-6 col-xs-12">
											<label for="nombre_fase">Título <span class="required">*</span></label>
											<input type="text" name="nombre_fase" id="nombre_fase" class="form-control" value="<%- nombre_fase %>" required>
										</div>
										<div class="col-md-4 col-sm-6 col-xs-12">
											<label for="fecha_inicio_fase">Fecha inicio <span class="required">*</span></label>
											<input type="text" name="fecha_inicio_fase" id="fecha_inicio_fase" class="form-control datepicker" data-inputmask="'mask':'9999-99-99'" value="<%- fecha_inicio_fase %>" required>
										</div>
										<div class="col-md-4 col-sm-6 col-xs-12">
											<label for="fecha_fin_fase">Fecha fin <span class="required">*</span></label>
											<input type="text" name="fecha_fin_fase" id="fecha_fin_fase" class="form-control datepicker" data-inputmask="'mask':'9999-99-99'" value="<%- fecha_fin_fase %>" required>
										</div>
									</div>
									<div class="row">
										<div class="col-md-4 col-sm-6 col-xs-12">
											<label for="codigo_privacidad_contenido">Privacidad <span class="required">*</span></label>
											<select name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull(Route.route('privacidad.index'))%>" data-placeholder="Seleccione..." placeholder="Seleccione..." data-initial-value="<%- codigo_privacidad_contenido %>" data-denied="<%- window._tp.typePrivacy['private']%>" data-lang="program.phases.privacy" style="width: 100%" value="<%- codigo_privacidad_contenido %>" required>
											</select>
										</div>
										<div class="col-md-4 col-sm-6 col-xs-12">
											<label for="codigo_evaluacion_emprendimiento">Evaluación emprendimiento</label>
											<select name="codigo_evaluacion_emprendimiento" id="codigo_evaluacion_emprendimiento" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull(Route.route('evaluacion.emprendimiento'))%>" data-placeholder="Seleccione..." placeholder="Seleccione..." data-initial-value="<%- codigo_evaluacion_emprendimiento %>" style="width: 100%" value="<%- codigo_evaluacion_emprendimiento %>">
											</select>
										</div>
										<div class="col-md-2 col-sm-6 col-xs-12">
											<label for="rango_superior_evaluacion">Rango sup. eval.</label>
											<input type="number" class="form-control text-center" name="rango_superior_evaluacion" id="rango_superior_evaluacion"  min="0" step="5" value="<%- rango_superior_evaluacion ? rango_superior_evaluacion : 0 %>">
										</div>
										<div class="col-md-2 col-sm-6 col-xs-12">
											<label for="rango_inferior_evaluacion">Rango inrior. eval.</label>
											<input type="number" class="form-control text-center" name="rango_inferior_evaluacion" id="rango_inferior_evaluacion"  min="0" step="5" value="<%- rango_inferior_evaluacion ? rango_inferior_evaluacion : 0 %>">
										</div>
									</div>
									<div class="row">
										<div class="col-md-2 col-sm-6 col-xs-12">
											<label for="numero_maximo_evaluadores">Núm. evaluadores</label>
											<input type="number" class="form-control text-center" name="numero_maximo_evaluadores" id="numero_maximo_evaluadores"  min="0" max="15" value="<%- numero_maximo_evaluadores ? numero_maximo_evaluadores : 0 %>">
										</div>
										<div class="col-md-10 col-sm-12 col-xs-12">
											<br>
											<div class="checkbox-inline">
												<label class="checkbox-inline">
													<input type="checkbox" name="asignacion_especialidad" class="flat" <%- asignacion_especialidad ? 'checked' : '' %> > <strong>Asignación especialidad de evaluador</strong>
												</label>
											</div>
											<div class="checkbox-inline">
												<label class="checkbox-inline">
													<input type="checkbox" name="fase_entidad_editable" class="flat" <%- fase_entidad_editable ? 'checked' : '' %> > <strong>Emprendimiento editable por evaluador</strong>
												</label>
				                            </div>
											<div class="checkbox-inline">
												<label class="checkbox-inline">
													<input type="checkbox" name="fase_registro" class="flat" <%- fase_registro ? 'checked' : '' %> > <strong>Fase registro</strong>
												</label>
											</div>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-4 col-sm-8 col-xs-12">
											<div class="checkbox-inline">
												<label class="checkbox-inline">
													<input type="checkbox" name="edicion_formulario_registro" id="edicion_formulario_registro" class="flat" <%- edicion_formulario_registro ? 'checked' : '' %> > <strong>Edición formulario registro</strong>
												</label>
											</div>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<div id="registry-form-edition-date">
												{{-- Render id:item-registry-form-edition-date-tpl --}}
											</div>
										</div>
									</div>
									<br>
									<div class="row">
										<div class="col-md-12 col-xs-12">
											<label>Resumen <span class="required">*</span></label>
											<textarea name="resumen_fase" id="resumen_fase" class="form-control" data-parsley-maxlength="200" value="<%- resumen_fase %>" required><%- resumen_fase %></textarea>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12 form-group">
											<label>Descripción <span class="required">*</span></label>
											<section id="description-fase-editor">
												{{-- Render component pulse-editor --}}
												<input type="hidden" name="descripcion_fase" required>
											</section>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</script>

	<script type="text/template" id="item-registry-form-edition-date-tpl">
		<div id="form-edition-date">
			<label for="fecha_edicion_formulario_registro">Fecha edición formulario <span class="required">*</span></label>
			<input type="text" name="fecha_edicion_formulario_registro" id="fecha_edicion_formulario_registro" class="form-control datepicker" data-inputmask="'mask':'9999-99-99'" required>
		</div>
	</script>

	{{-- template phases --}}
	<script type="text/template" id="item-phases-tpl">
		<div class="dd-handle dd3-handle">
			<i class="fa fa-reorder"></i>
		</div>
		<div class="dd3-content">
			<div class="col-md-4 col-sm-4 col-xs-4">
				<div class="collapsed-item-content ellipsis">
					<%- nombre_fase %>
				</div>
			</div>
			<div class="col-md-4 col-sm-4 col-xs-4">
				<p class="collapsed-item-content ellipsis">
					<%- resumen_fase %>
				</p>
			</div>
			<div class="col-md-4 col-sm-4 col-xs-4">
				<div class="text-right">
					<button title="Editar fase" class="btn btn-default btn-xs primary edit-phase close-hover-circle">
						<i class="glyphicon glyphicon-pencil blue"></i>
					</button>
					<% if( typeof(codigo_estado) === "undefined" || (codigo_estado == window._tp.getState['active']) ) { %>
						<button title="Inactivar fase" class="btn btn-default btn-xs active-phase close-hover-circle"><i class="glyphicon glyphicon-ok green"></i></button>
					<% }else{ %>
						<button title="Activar fase" class="btn btn-default btn-xs inactive-phase close-hover-circle"><i class="glyphicon glyphicon-remove red"></i></button>
					<% } %>
				</div>
			</div>
		</div>
	</script>

	{{-- section phase active --}}
	<script type="text/template" id="phase-active-tpl">
		<p>Realmente desea realizar esta acción para esta fase?</p>
	</script>

@stop
