{{-- views/form/create-edit.blade.php --}}
@extends('form.form')

@section('form.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content">
				<div class="x_title">
					<h2>Formulario</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
							<a href="{{route('formulario.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					@if(isset($form))
		              	<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
							<li role="form-questions"><a href="#tab_form-questions" role="tab" id="form-questions-tab" data-toggle="tab" aria-expanded="false">General</a>
							</li>
							<li role="form_versions_platform" class="active"><a href="#tab_form_versions_platform" role="tab" id="form_versions-platform-tab" data-toggle="tab" aria-expanded="false">Versiones</a>
							</li>
		              	</ul>
					@endif
	                <div id="myTabContent" class="tab-content">
						<div role="tabpanel" class="tab-pane fade" id="tab_form-questions" aria-labelledby="form-questions-tab">
							<!-- start general form -->
							<div class="well">
								{!! Form::open(array('route' => null, 'id' => 'form-survey', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
								<div class="row">
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Nombre <span class="required">*</span></label>
										<input type="text" name="nombre_encuesta" id="nombre_encuesta" class="form-control" value="{{ isset($form) ? $form->nombre_encuesta : '' }}" required>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Texto botón</label>
										<input type="text" name="label_boton_finalizar_encuesta" id="label_boton_finalizar_encuesta" class="form-control" value="{{ isset($form) ? $form->label_boton_finalizar_encuesta : '' }}">
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Tipo <span class="required">*</span></label>
										<select type="text" name="codigo_tipo_encuesta" id="codigo_tipo_encuesta" class="form-control" required>
											<option value="">Seleccione...</option>
											@foreach($formType as $value)
												<option value="{{ $value->codigo_tipo_encuesta }}" {{ isset($form) ? $form->codigo_tipo_encuesta == $value->codigo_tipo_encuesta ? 'selected' : '' : '' }}>{{ $value->nombre_tipo_encuesta }}</option>
											@endforeach
										</select>
									</div>
								</div>
								<div class="row">
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Orientación <span class="required">*</span></label>
										<select type="text" name="codigo_orientacion_encuesta" id="codigo_orientacion_encuesta" class="form-control" required>
											<option value="">Seleccione...</option>
											@foreach ($formOrientation as $value)
												<option value="{{ $value->codigo_orientacion_encuesta }}" {{ isset($form) ?  $form->codigo_orientacion_encuesta == $value->codigo_orientacion_encuesta ? 'selected' : '' : '' }}>{{ $value->nombre_orientacion_encuesta }}</option>
											@endforeach
										</select>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label data-format="alias">Color</label>
										<div class="input-group colorpicker-component sample-selector">
											<input type="text" value="{{ isset($form) ? $form->color_encuesta : '' }}" name="color_encuesta" id="color_encuesta" class="form-control sample-selector" />
											<span class="input-group-addon"><i></i></span>
										</div>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Color fondo</label>
										<div class="input-group colorpicker-component sample-selector">
											<input type="text" value="{{ isset($form) ? $form->color_fondo_encuesta : '' }}" name="color_fondo_encuesta" id="color_fondo_encuesta" class="form-control sample-selector" />
											<span class="input-group-addon"><i></i></span>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-4 col-sm-4 col-xs-12">
										<label>Privacidad contenido <span class="required">*</span></label>
										<select type="text" name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control" required>
											<option value="">Seleccione...</option>
											@foreach ($privacyContent as $value)
												<option value="{{ $value->id }}" {{ isset($form) ? $form->codigo_privacidad_contenido == $value->id ? 'selected' : '' : '' }}>{{ $value->text }}</option>
											@endforeach
										</select>
									</div>
									<div class="col-md-4 col-sm-4 col-xs-12">
										<br>
										<div class="checkbox-inline">
											<label class="checkbox-inline">
												<input type="checkbox" name="editar_encuesta" class="flat" {{ isset($form) ? $form->editar_encuesta ? 'checked' : '' : '' }} > <strong>Editable</strong>
											</label>
										</div>
										{{-- <label>Tipo paginación</label>
										<select type="text" name="tipo_paginacion_encuesta" id="tipo_paginacion_encuesta" class="form-control" required>
											<option value="">Seleccione...</option>
											@foreach ($paginationType as $key => $value)
												<option value="{{ $key }}" {{ isset($form) ? $form->tipo_paginacion_encuesta == $key ? 'selected' : '' : '' }}>{{ $value }}</option>
											@endforeach
										</select> --}}
									</div>
								</div>
								<div class="row">
									<div class="col-xs-12">
										<label>Descripción <span class="required">*</span></label>
										<textarea type="text" name="descripcion_encuesta" id="descripcion_encuesta" class="form-control" data-parsley-maxlength="200" value="{{ isset($form) ? $form->descripcion_encuesta : '' }}" required>{{ isset($form) ? $form->descripcion_encuesta : '' }}</textarea>
									</div>
								</div>
								<div class="row">
									<div class="col-md-12">
										<label>Imagen</label>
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
															<img id="img-form-tocrop" src="{{ isset($form) ? $form->imagen_encuesta : '' }}" class="iuc__image-to-crop" />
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

												<input type="hidden" name="imagen_encuesta" value="{{ isset($form) ? $form->imagen_encuesta : '' }}">
												<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
											</div>
										</div>
									</div>
								</div>
								<div class="row">
									<div class="col-md-12 form-group">
										<label>Respuesta <span class="required">*</span></label>
										<section id="form-project-editor">
											{{-- Render component pulse-editor --}}
											<input type="hidden" name="respuesta_encuesta" value="{{ isset($form) ? $form->respuesta_encuesta : '' }}" required>
										</section>
									</div>
								</div>
								<div class="row">
									<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
										<button type="submit" class="btn btn-success btn-block">{{ isset($form) ? 'Editar' : 'Guardar' }}</button>
									</div>
								</div>
								{!! Form::close() !!}
							</div>
							<!-- end general form -->
						</div>
						<div role="tabpanel" class="tab-pane fade active in" id="tab_form_versions_platform" aria-labelledby="form_versions-platform-tab">
							<div class="row">
								<div class="col-md-4 col-md-offset-4 col-sm-4 col-sm-offset-4 col-xs-12">
									<div id="form-versions-content">

									</div>
								</div>
							</div>
							<br>
							<div class="x_panel">
								<div class="row">
									<div class="col-md-12">
										<div id="pagination-type">

										</div>
									</div>
								</div>
							</div>
						</div>
	              	</div>
	            </div>
			</div>
		</div>
	</div>

	{{-- template form versions --}}
	<script type="text/template" id="form-versions-tpl">
		<div class="col-md-10 col-sm-10 col-xs-10">
			<label>Versión <span class="required">*</span></label>
			<select type="text" name="codigo_version_encuesta" id="codigo_version_encuesta" class="form-control" required>
				<option value="">Seleccione...</option>
				<% _.each(versions, function (option) { %>
					<option value="<%- option.codigo_version_encuesta %>" @if(isset($form)) <%- {{ $form->codigo_version_encuesta }} == option.codigo_version_encuesta ? 'selected' : '' %> @else '' @endif ><%- option.comentario_version_encuesta %></option>
				<% }) %>
			</select>
		</div>
		<div class="col-md-2 col-sm-2 col-xs-2">
			<div class="round-button">
				<div class="round-button-circle">
					<a href="" title="Agregar versión" class="round-button">
						<i class="fa fa-plus"></i>
					</a>
				</div>
			</div>
		</div>
	</script>

	{{-- Template section option comentary form version --}}
	<script type="text/template" id="form-modal-tpl">
		<label>Comentario versión <span class="required">*</span></label>
		<input type="text" name="comentario_version_encuesta" id="comentario_version_encuesta" class="form-control" value="" required>
	</script>

	{{-- Template modal add question group --}}
	<script type="text/template" id="form-modal-group-tpl">
		<form id="form-modal-group-question">
			<label>Título <span class="required">*</span></label>
			<section id="title-question-group">
				{{-- Render component pulse-editor --}}
				<input type="hidden" name="nombre_grupo_pregunta_encuesta" required>
			</section>
			<label>Descripción</span></label>
			<section id="description-question-group">
				{{-- Render component pulse-editor --}}
				<input type="hidden" name="desc_grupo_pregunta_encuesta">
			</section>
		</form>
	</script>

	{{-- Template section edit questions form --}}
	<script type="text/template" id="form-questions-edit-tpl">
		{!! Form::open(array('route' => null, 'id' => 'form-questions', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
		<div class="row">
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Tipo paginación <span class="required">*</span></label>
				<select type="text" name="tipo_paginacion_encuesta" id="tipo_paginacion_encuesta" class="form-control" required>
					<option value="">Seleccione...</option>
					@foreach ($paginationType as $key => $value)
						<option value="{{ $key }}" {{ isset($form) ? $form->tipo_paginacion_encuesta == $key ? 'selected' : '' : '' }}>{{ $value }}</option>
					@endforeach
				</select>
			</div>
			<div class="col-md-2 col-sm-6 col-xs-12">
				<div id="pagination-form">
					<label>Núm. preguntas por página <span class="required">*</span></label>
					<input type="number" name="paginacion_encuesta" id="paginacion_encuesta" min="1" value="{{ isset($form) ? $form->tipo_paginacion_encuesta == App\Models\Core\Formulario::getPagination('questions') ? $form->paginacion_encuesta : '' : '' }}" class="form-control text-center" required/>
				</div>
			</div>
		</div>
		<br>
		<div class="well">
			<div class="row">
				<div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-12">
					<div id="content-questions">
						{{-- Render id="add-item-page-tpl" --}}
					</div>
					{{--<div class="content-questions-form">
						<!-- start courses -->
						<ul class="inline-list-grid">
							<li>
								<div class="wrap-result-count">
									{{-- Render browse result count template --}}
								{{--</div>
							</li>
							<li>
								<div class="wrap-pagination">
									{{-- Render Pagination--}}
								{{--</div>
							</li>
						</ul>
						<div id="article-list">
							@include('public.noresults', ['message' => 'No hay resultados.'])
							<div id="content-asked-questions" class="content-panels">
								{{-- render question item --}}
							{{--</div>
		                </div>
						<ul class="inline-list-grid">
							<li>
								<div class="wrap-result-count">
									{{-- Render browse result count template --}}
								{{--</div>
							</li>
							<li>
								<div class="wrap-pagination">
									{{-- Render Pagination--}}
								{{--</div>
							</li>
						</ul>
						<!-- end courses -->
					</div>--}}
				</div>
				<!-- <div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-12 text-center">
					<div class="section-questions">
						<div class="" role="tabpanel" data-example-id="togglable-tabs">
			              	<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
								<li role="edit-questions" class="active"><a href="#tab_edit-questions" role="tab" id="edit-questions-tab" data-toggle="tab" aria-expanded="false">Editar</a>
								</li>
								<li role="form_versions_platform"><a href="#tab_form_versions_platform" role="tab" id="form_versions-platform-tab" data-toggle="tab" aria-expanded="false">Opciones</a>
								</li>
			              	</ul>
			                <div id="myTabContent" class="tab-content">
								<div role="tabpanel" class="tab-pane fade active in" id="tab_edit-questions" aria-labelledby="edit-questions-tab">
									<div class="row">
										<div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-10 col-xs-offset-1">
											<label class="pull-left">Título</label>
											<input type="text" name="texto_pregunta_encuesta" id="texto_pregunta_encuesta" class="form-control" value="" required>
										</div>
										<div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-10 col-xs-offset-1">
											<label class="pull-left">Descripción</label>
											<input type="text" name="texto_opcional_pregunta" id="texto_opcional_pregunta" class="form-control" value="" required>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div> -->
				{{--<div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-12 text-center">
					<div class="add-questions">
						<!-- Split button -->
						<div class="btn-group btn-question">
						  	<button type="button" class="btn btn-success"><i class="fa fa-plus"></i> <strong>Nueva pregunta</strong></button>
						  	<button type="button" class="btn btn-success dropdown-toggle" data-toggle="dropdown" aria-expanded="false">
								<span class="caret"></span>
								<span class="sr-only">Toggle Dropdown</span>
						    </button>
						  	<ul class="dropdown-menu tp_dropdown-menu" role="menu">
								<li>
									<ul class="elements-aling">
										<li>
											<div>
												<a class="q-elements tp_popover" data-container="body" data-placement="right" data-toggle="popover" data-template="#open-option-tpl" data-title="Abierta"><i class="fa fa-list-ul"></i> Abierta</a>
											</div>
										</li>
										<li>
											<div>
												<a class="q-elements tp_popover" data-container="body" data-toggle="popover" data-placement="right" data-template="#simple-close-option-tpl" data-title="Cerrada simple"><i class="fa fa-star-o"></i> Cerrada simple</a>
											</div>
										</li>
										<li>
											<div>
												<a class="q-elements tp_popover" data-container="body" data-toggle="popover" data-placement="right" data-template="#multiple-close-option-tpl" data-title="Cerrada múltiple"><i class="fa fa-bars"></i> Cerrada múltiple</a>
											</div>
										</li>
									</ul>
								</li>
								<li>
									<ul class="elements-aling">
										<li>
											<div>
												<a class="q-elements tp_popover" data-container="body" data-toggle="popover" data-placement="right" data-template="#upload-option-tpl" data-title="Upload"><i class="fa fa-upload"></i> Upload</a>
											</div>
										</li>
										<li>
											<div>
												<a class="q-elements tp_popover" data-container="body" data-toggle="popover" data-placement="right" data-template="#matrix-option-tpl" data-title="Matriz"><i class="fa fa-table"></i> Matriz</a>
											</div>
										</li>
									</ul>
								</li>
						  	</ul>
						</div>
					</div>
				</div>--}}
			</div>
		</div>
		{!! Form::close() !!}
	</script>

	{{-- Template section pagination type --}}
	<script type="text/template" id="form-pagination-type-tpl">
		<div class="x_panel">
			<div class="row">
				<div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-12">
					<div class="content-questions-form">
						<!-- start courses -->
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
						<div id="article-list">
							@include('public.noresults', ['message' => 'No hay resultados.'])
							<ul id="tp_list-content-article" class="list-unstyled msg_list browse-list-course">
								{{-- Render course list --}}
							</ul>
		                </div>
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
						<!-- end courses -->
					</div>
				</div>
			</div>
		</div>
	</script>

	<script type="text/template" id="questions-list-tpl">
		<h3><%- numero_pregunta_encuesta %>. <%- texto_pregunta_encuesta %></h3>
	</script>

	<script type="text/template" id="questions-list-edit-tpl">
		<h3><%- numero_pregunta_encuesta %>. <%- texto_pregunta_encuesta %></h3>
	</script>

	{{-- Template item page --}}
	<script type="text/template" id="add-item-page-tpl">
		<div class="add-page-container text-center">
			<div class="add-group-container">
				<div class="btn-group">
	                <a class="text-button add-page"><i class="fa fa-file-text"></i> Agregar página</a>
	                <!-- <a class="add-group" ><i class="fa fa-file-text-o"></i> Agregar grupo</a> -->
	                <a class="text-button add-question" ><i class="fa fa-question-circle"></i> Agregar pregunta</a>
	                <!-- <a class="btn btn-primary add-subquestion" ><i class="fa fa-question"></i> Agregar subpregunta</a> -->
	          	</div>
			</div>
		</div>
		<br>
		<section id="page-<%- page %>" class="page">
			<header><h3><strong>Página <%- page %></strong></h3></header>
			<div class="tile-stats add-item-group">
				<div class="continer-group">
					{{-- Render id="add-item-group-tpl" --}}
				</div>
				<div class="add-actions-container text-center">
					{{-- Render id="actions-question-tpl" --}}
				</div>
			</div>
		</section>
		<br>
	</script>

	{{-- Template item group --}}
	<script type="text/template" id="add-item-group-tpl">
		<section id="group-<%- codigo_grupo_pregunta_encuesta %>" class="">
			<header><h3><strong><%- nombre_grupo_pregunta_encuesta %></strong></h3></header>
			<div class="tile-stats add-item-question">
				{{-- Render id="add-item-question-tpl" --}}
			</div>
		</section>
		<br>
		<div class="actions-question-container text-center">
			{{-- Render id="actions-question-tpl" --}}
		</div>
	</script>

	{{-- Template item question --}}
	<script type="text/template" id="add-item-question-tpl">

	</script>

	{{-- Template buttons --}}
	<script type="text/template" id="actions-question-tpl">
		<div class="btn-group">
			<a id="add-group-q" class="text-button add-group"><i class="fa fa-copy"></i> Agregar grupo</a>
			<a id="add-question-q" class="text-button add-question"><i class="fa fa-question-circle"></i> Agregar pregunta</a>
			<a id="add-subquestion-q" class="text-button add-subquestion"><i class="fa fa-question"></i> Agregar subpregunta</a>
		</div>
	</script>

	{{-- Template open option --}}
	<script type="text/template" id="open-option-tpl">
		<ul class="unordered-list-content">
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Texto simple
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Texto largo
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Número
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Año
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Contraseña
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Check
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Email
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Url estricta
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Url simple
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Fecha abierta
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Ciiu
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Teléfono
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Porcentaje
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Integer
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Fecha anterior
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Moneda (valor positivo)
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Moneda (valor negativo)
					</a>
				</div>
			</li>
		</ul>
	</script>

	{{-- Template simple close option --}}
	<script type="text/template" id="simple-close-option-tpl">
		<ul class="unordered-list-content">
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Municipio
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Select (opciones)
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Nivel estudio
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Sector económico
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Documento identificación
					</a>
				</div>
			</li>
		</ul>
	</script>

	{{-- Template multiple close option --}}
	<script type="text/template" id="multiple-close-option-tpl">
		<ul class="unordered-list-content">
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Checkbox (opciones matriz)
					</a>
				</div>
			</li>
		</ul>
	</script>

	{{-- Template upload option --}}
	<script type="text/template" id="upload-option-tpl">
		<ul class="unordered-list-content">
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Imagen
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Imagen multiple
					</a>
				</div>
			</li>
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Archivo
					</a>
				</div>
			</li>
		</ul>
	</script>

	{{-- Template matrix close option --}}
	<script type="text/template" id="matrix-option-tpl">
		<ul class="unordered-list-content">
			<li>
				<div>
					<a class="elements-aling q-elements-content"><i class="fa fa-calendar"></i> Radios (Opciones matriz)
					</a>
				</div>
			</li>
		</ul>
	</script>

	{{-- =================== type of questions =================== --}}
	{{-- open question & answer survey --}}
	@include('form.questions.openquestion')
	{{-- single question & answer survey --}}
	@include('form.questions.singlequestion')
	{{-- multiple question & answer survey --}}
	@include('form.questions.multiplequestion')
	{{-- uploader question & answer survey --}}
	@include('form.questions.uploaderquestion')
	{{-- Matriz question & answer survey --}}
	@include('form.questions.matrizquestion')

@stop
