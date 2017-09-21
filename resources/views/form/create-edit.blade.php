{{-- views/form/index.blade.php --}}
@extends('form.form')

@section('form.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content">
				<div class="x_title">
					<h2>Rol</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
							<a href="{{route('formulario.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
	              	<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
						<li role="permissions_administrator" class="active"><a href="#tab_permissions_administrator" role="tab" id="permissions-administrator-tab" data-toggle="tab" aria-expanded="false">General</a>
						</li>
						@if(isset($form))
						<li role="permissions_platform"><a href="#tab_permissions_platform" role="tab" id="permissions-platform-tab" data-toggle="tab" aria-expanded="false">Versiones</a>
						</li>
						@endif
	              	</ul>
	                <div id="myTabContent" class="tab-content">
						<div role="tabpanel" class="tab-pane fade active in" id="tab_permissions_administrator" aria-labelledby="permissions-administrator-tab">
							<!-- start general form -->

							<div class="well">
								{!! Form::open(array('route' => null, 'id' => 'form-survey', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
								<div class="row">
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Nombre</label>
										<input type="text" name="nombre_encuesta" id="nombre_encuesta" class="form-control" value="" required>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Texto botón</label>
										<input type="text" name="label_boton_finalizar_encuesta" id="label_boton_finalizar_encuesta" class="form-control" value="" required>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Tipo</label>
										<select type="text" name="codigo_tipo_encuesta" id="codigo_tipo_encuesta" class="form-control" required>
											<option value="">Seleccione...</option>

										</select>
									</div>
								</div>
								<div class="row">
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Orientación</label>
										<select type="text" name="codigo_orientacion_encuesta" id="codigo_orientacion_encuesta" class="form-control" required>
											<option value="">Seleccione...</option>

										</select>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Privacidad contenido</label>
										<select type="text" name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control" required>
											<option value="">Seleccione...</option>

										</select>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Tipo paginación</label>
										<select type="text" name="tipo_paginacion_encuesta" id="tipo_paginacion_encuesta" class="form-control" required>
											<option value="">Seleccione...</option>

										</select>
									</div>
								</div>
								<div class="row">
									<div class="col-md-4 col-sm-4 col-xs-12">
			                            <label data-format="alias" class="control-label">Color</label>
		                            	<div class="input-group colorpicker-component sample-selector">
		                              		<input type="text" value="" name="color_encuesta" id="color_encuesta" class="form-control sample-selector" />
		                                	<span class="input-group-addon"><i></i></span>
		                            	</div>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label class="control-label">Color fondo</label>
		                            	<div class="input-group colorpicker-component sample-selector">
		                              		<input type="text" value="" name="color_fondo_encuesta" id="color_fondo_encuesta" class="form-control sample-selector" />
		                                	<span class="input-group-addon"><i></i></span>
		                            	</div>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<br>
										<div class="checkbox-inline">
											<label class="checkbox-inline">
												<input type="checkbox" name="editar_encuesta" class="flat" > <strong>Editable</strong>
											</label>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-xs-12">
										<label>Descripción</label>
										<textarea type="text" name="descripcion_encuesta" id="descripcion_encuesta" class="form-control" data-parsley-maxlength="200" value="" required></textarea>
									</div>
								</div>
								<div class="row">
									<div class="col-md-12">
										<label>Imágen</label>
										<div class="x_panel">
											{{-- Content crop and uploader image --}}
											<div id="wrap-article-uploader-tocrop" class="content-area-crop-image">
												<div class="row __fx-main-content">
													<div class="col-xs-12 col-md-6 __fx-column">
														<h5 class="green">Ajustar la imagen:</h5>
														<div class="clearfix">
															<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
															<div id="uploader-form-image" class="uploader-article-img iuc__image-uploader">
																<!-- Render image uploader -->
															</div>
														</div>
														<div id="image-crop-form" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
															<img id="img-form-tocrop" src="" class="iuc__image-to-crop" />
														</div>
													</div>

													<div class="col-xs-12 col-md-6 __fx-column">
														<h5 class="green">Vista previa:</h5>
														<p class="">Tamaño real de la imagen (780px X 520px)</p>
														<div id="preview-form-img" class="iuc__content-image-preview" style="width:100%">
															<img id="form-preview-tocrop" src="" class="" />
														</div>
													</div>
												</div>

												<input type="hidden" name="imagen_encuesta" value="">
												<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
											</div>
										</div>
									</div>
								</div>

								<div class="row">
									<div class="col-md-12 form-group">
										<label>Contenido</label>
										<section id="form-project-editor">
											{{-- Render component pulse-editor --}}
											<input type="hidden" name="respuesta_encuesta" value="" required>
										</section>
									</div>
								</div>
								<br>
								<div class="row">
									<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
										<button type="submit" class="btn btn-success btn-block">{{ isset($form) ? 'Editar' : 'Guardar' }}</button>
									</div>
								</div>
								{!! Form::close() !!}
							</div>
							<!-- end general form -->
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_permissions_platform" aria-labelledby="permissions-platform-tab">
							<!-- start user roles platform -->
							<div id="multiple-select-platform">

							</div>
							<!-- end user roles platform -->
						</div>
	              	</div>
	            </div>
			</div>
		</div>
	</div>
@stop
