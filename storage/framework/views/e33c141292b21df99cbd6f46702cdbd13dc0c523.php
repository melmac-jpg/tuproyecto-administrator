<?php $__env->startSection('form.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content content-x">
				<div class="x_title">
					<h2>Formulario</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
							<a href="<?php echo e(route('formulario.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<?php if(isset($form)): ?>
	              	<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
						<li role="form-questions" class="active"><a href="#tab_form-questions" role="tab" id="form-questions-tab" data-toggle="tab" aria-expanded="false">General</a>
						</li>
						<li role="form_versions_platform"><a href="#tab_form_versions_platform" role="tab" id="form_versions-platform-tab" data-toggle="tab" aria-expanded="false">Versiones</a>
						</li>
	              	</ul>
				<?php endif; ?>
                <div id="myTabContent" class="tab-content">
					<div role="tabpanel" class="tab-pane fade active in" id="tab_form-questions" aria-labelledby="form-questions-tab">
						<!-- start general form -->
						<div class="well">
							<?php echo Form::open(array('route' => null, 'id' => 'form-survey', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')); ?>

							<div class="row">
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Nombre <span class="required">*</span></label>
									<input type="text" name="nombre_encuesta" id="nombre_encuesta" class="form-control" value="<?php echo e(isset($form) ? $form->nombre_encuesta : ''); ?>" required>
								</div>
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Texto botón</label>
									<input type="text" name="label_boton_finalizar_encuesta" id="label_boton_finalizar_encuesta" class="form-control" value="<?php echo e(isset($form) ? $form->label_boton_finalizar_encuesta : ''); ?>">
								</div>
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Tipo <span class="required">*</span></label>
									<select type="text" name="codigo_tipo_encuesta" id="codigo_tipo_encuesta" class="form-control" required>
										<option value="">Seleccione...</option>
										<?php $__currentLoopData = $formType; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
											<option value="<?php echo e($value->codigo_tipo_encuesta); ?>" <?php echo e(isset($form) ? $form->codigo_tipo_encuesta == $value->codigo_tipo_encuesta ? 'selected' : '' : ''); ?>><?php echo e($value->nombre_tipo_encuesta); ?></option>
										<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
									</select>
								</div>
							</div>
							<div class="row">
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Orientación <span class="required">*</span></label>
									<select type="text" name="codigo_orientacion_encuesta" id="codigo_orientacion_encuesta" class="form-control" required>
										<option value="">Seleccione...</option>
										<?php $__currentLoopData = $formOrientation; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
											<option value="<?php echo e($value->codigo_orientacion_encuesta); ?>" <?php echo e(isset($form) ?  $form->codigo_orientacion_encuesta == $value->codigo_orientacion_encuesta ? 'selected' : '' : ''); ?>><?php echo e($value->nombre_orientacion_encuesta); ?></option>
										<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
									</select>
								</div>
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label data-format="alias">Color</label>
									<div class="input-group colorpicker-component sample-selector">
										<input type="text" value="<?php echo e(isset($form) ? $form->color_encuesta : ''); ?>" name="color_encuesta" id="color_encuesta" class="form-control sample-selector" />
										<span class="input-group-addon"><i></i></span>
									</div>
								</div>
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Color fondo</label>
									<div class="input-group colorpicker-component sample-selector">
										<input type="text" value="<?php echo e(isset($form) ? $form->color_fondo_encuesta : ''); ?>" name="color_fondo_encuesta" id="color_fondo_encuesta" class="form-control sample-selector" />
										<span class="input-group-addon"><i></i></span>
									</div>
								</div>
							</div>
							<div class="row">
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Privacidad contenido <span class="required">*</span></label>
									<select type="text" name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control" required>
										<option value="">Seleccione...</option>
										<?php $__currentLoopData = $privacyContent; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
											<option value="<?php echo e($value->id); ?>" <?php echo e(isset($form) ? $form->codigo_privacidad_contenido == $value->id ? 'selected' : '' : ''); ?>><?php echo e($value->text); ?></option>
										<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
									</select>
								</div>
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Tipo paginación <span class="required">*</span></label>
									<select type="text" name="tipo_paginacion_encuesta" id="tipo_paginacion_encuesta" class="form-control" required>
										<option value="">Seleccione...</option>
										<?php $__currentLoopData = $paginationType; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $key => $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
											<option value="<?php echo e($key); ?>" <?php echo e(isset($form) ? $form->tipo_paginacion_encuesta == $key ? 'selected' : '' : ''); ?>><?php echo e($value); ?></option>
										<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
									</select>
								</div>
								<div class="col-md-4 col-sm-4 col-xs-12">
									<div id="pagination-form">
										
									</div>
								</div>
							</div>
							<div class="row">
								<div class="col-md-3 col-sm-3 col-xs-12">
									<div class="checkbox-inline">
										<label class="checkbox-inline">
											<input type="checkbox" name="editar_encuesta" class="flat" <?php echo e(isset($form) ? $form->editar_encuesta ? 'checked' : '' : ''); ?> > <strong>Editable</strong>
										</label>
									</div>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-xs-12">
									<label>Descripción <span class="required">*</span></label>
									<textarea type="text" name="descripcion_encuesta" id="descripcion_encuesta" class="form-control" data-parsley-maxlength="200" value="<?php echo e(isset($form) ? $form->descripcion_encuesta : ''); ?>" required><?php echo e(isset($form) ? $form->descripcion_encuesta : ''); ?></textarea>
								</div>
							</div>
							<div class="row">
								<div class="col-md-12">
									<label>Imagen</label>
									<div class="x_panel">
										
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
														<img id="img-form-tocrop" src="<?php echo e(isset($form) ? $form->imagen_encuesta : ''); ?>" class="iuc__image-to-crop" />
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

											<input type="hidden" name="imagen_encuesta" value="<?php echo e(isset($form) ? $form->imagen_encuesta : ''); ?>">
											<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
										</div>
									</div>
								</div>
							</div>
							<div class="row">
								<div class="col-md-12 form-group">
									<label>Respuesta <span class="required">*</span></label>
									<section id="form-project-editor">
										
										<input type="hidden" name="respuesta_encuesta" value="<?php echo e(isset($form) ? $form->respuesta_encuesta : ''); ?>" required>
									</section>
								</div>
							</div>
							<div class="row">
								<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
									<button type="submit" class="btn btn-success btn-block"><?php echo e(isset($form) ? 'Editar' : 'Guardar'); ?></button>
								</div>
							</div>
							<?php echo Form::close(); ?>

						</div>
						<!-- end general form -->
					</div>
					<div role="tabpanel" class="tab-pane fade" id="tab_form_versions_platform" aria-labelledby="form_versions-platform-tab">
						<div class="row">
							<div class="col-md-4 col-md-offset-4 col-sm-4 col-sm-offset-4 col-xs-12">
								<div id="form-versions-content">
									
								</div>
							</div>
						</div>
						<br>
						
						<div class="row">
							<div class="col-md-10 col-md-offset-1 col-sm-10 col-sm-offset-1 col-xs-12">
								<div id="pagination-type">
									
								</div>
							</div>
						</div>
						
					</div>
              	</div>
			</div>
		</div>
	</div>

	
	<script type="text/template" id="form-pagination-tpl">
		<label>Núm. preguntas por página <span class="required">*</span></label>
		<input type="number" name="paginacion_encuesta" id="paginacion_encuesta" min="1" value="<?php echo e(isset($form) ? $form->tipo_paginacion_encuesta == App\Models\Core\Formulario::getPagination('questions') ? $form->paginacion_encuesta : '' : ''); ?>" class="form-control text-center" required/>
	</script>

	
	<script type="text/template" id="form-versions-tpl">
		<div class="row">
			<div class="col-md-10 col-sm-10 col-xs-10">
				<label>Versión <span class="required">*</span></label>
				<select name="codigo_version_encuesta" id="codigo_version_encuesta" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('formulario.version.index')); ?>" data-initial-value="<%- codigo_version_encuesta %>" data-param="<%- codigo_encuesta %>" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%">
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
		</div>
	</script>

	
	<script type="text/template" id="form-modal-tpl">
		<label>Comentario versión <span class="required">*</span></label>
		<input type="text" name="comentario_version_encuesta" id="comentario_version_encuesta" class="form-control" value="" required>
		<p><strong>Al crear una nueva versión se inhabilitará la versión actual, si desea continuar haga clic en Enviar, de lo contrario haga clic en Cancelar.</strong></p>
	</script>

	
	<script type="text/template" id="form-modal-change-version-tpl">
		<p>¿Realmente desea cambiar de versión?</p>
	</script>

	
	<script type="text/template" id="form-modal-group-tpl">
		<label>Título <span class="required">*</span></label>
		<section id="title-question-group">
			
			<input type="hidden" name="nombre_grupo_pregunta_encuesta" required>
		</section>
		<label>Descripción</span></label>
		<section id="description-question-group">
			
			<input type="hidden" name="desc_grupo_pregunta_encuesta">
		</section>
	</script>

	
	<script type="text/template" id="form-questions-edit-tpl">
		<div id="content-pages">
			
		</div>
	</script>

	
	<script type="text/template" id="content-pages-tpl">
		<div class="add-page-question-container text-center">
			
      	</div>
		<br>
		<div class="container-pages">
			
		</div>
	</script>

	<script type="text/template" id="container-pages-tpl">
		<div class="x_panel tile-stats ">
			<div class="x_title">
                <h2><strong>Página <%- pagina_grupo_pregunta %></strong></h2>
				<% if(editable){ %>
	                <ul class="nav navbar-right panel_toolbox tp_panel-btnbox">
	                  	<!-- <li><a class="move-page" title="Mover"><i class="fa fa-arrows"></i> </a> -->
	                  	<!-- </li> -->
	                  	<li><a class="remove-page" data-value="<%- pagina_grupo_pregunta %>" title="Eliminar"><i class="fa fa-close"></i> </a>
	                  	</li>
	                </ul>
				<% } %>
                <div class="clearfix"></div>
          	</div>
			<div class="add-item-group">
				<div class="container-group">
					
				</div>
				<div class="add-actions-container text-center">
					
				</div>
			</div>
		</div>
		<div class="add-page-question-container text-center">
			
      	</div>
	</script>

	
	<script type="text/template" id="container-group-tpl">
		<div class="x_panel tile-stats add-item-question">
			<div class="x_title">
                <h2><strong><%= nombre_grupo_pregunta_encuesta %></strong></h2>
				<% if(editable){ %>
	                <ul class="nav navbar-right panel_toolbox tp_panel-btnbox">
	                  	<li><a class="edit-group" title="Editar"><i class="fa fa-pencil"></i> </a>
	                  	</li>
						<!-- <li><a class="move-group" title="Mover"><i class="fa fa-arrows"></i> </a> -->
	                  	</li>
	                  	<li><a class="remove-group" data-value="<%- codigo_grupo_pregunta_encuesta %>" title="Eliminar"><i class="fa fa-close"></i> </a>
	                  	</li>
	                </ul>
				<% } %>
                <div class="clearfix"></div>
          	</div>
			<div class="container-questions">
				
			</div>
			<div class="actions-question-container text-center">
				
			</div>
		</div>
	</script>

	
	
				
				<!-- <div class="actions-question-container text-center"> -->
					
				<!-- </div> -->
			
		
	

	
	<script type="text/template" id="container-btn-pages-tpl">
		<div class="btn-group">
			<a class="text-button add-page"><i class="fa fa-file-text"></i> Agregar página</a>
			<!-- <a class="text-button add-question"><i class="fa fa-question-circle"></i> Agregar pregunta</a> -->
		</div>
	</script>

	
	<script type="text/template" id="actions-question-tpl">
		<div class="btn-group buttons-for-question">
			<a id="add-group-q" class="text-button add-group" data-page="<%- typeof pagina_grupo_pregunta != 'undefined' ? pagina_grupo_pregunta : '' %>"><i class="fa fa-copy"></i> Agregar grupo</a>
			<a id="add-question-q" class="text-button add-question" data-group="<%- typeof codigo_grupo_pregunta_encuesta !='undefined' ? codigo_grupo_pregunta_encuesta : '' %>"><i class="fa fa-question-circle"></i> Agregar pregunta</a>
		</div>
	</script>

	
	<script type="text/template" id="actions-sub-question-tpl">
		<div class="buttons-for-sub-question">
			<div class="btn-group">
				<a id="add-question-q" class="text-button add-question" data-group="<%- typeof codigo_grupo_pregunta_encuesta != 'undefined' ? codigo_grupo_pregunta_encuesta : '' %>"><i class="fa fa-question-circle"></i> Agregar pregunta</a>
				<a id="add-subquestion-q" class="text-button add-subquestion" data-question="<%- typeof codigo_pregunta_encuesta != 'undefined' ? codigo_pregunta_encuesta : '' %>" ><i class="fa fa-question"></i> Agregar subpregunta</a>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="form-options-question-tpl">
		<div class="form-group">
			<div class="col-md-12 col-sm-12 col-xs-12">
				<label>Nombre</span></label>
				<section id="name-question">
					
					<input type="hidden" name="texto_pregunta_encuesta">
				</section>
			</div>
		</div>
		<div class="form-group">
			<div class="col-md-12 col-sm-12 col-xs-12">
				<label>Texto ayuda</span></label>
				<section id="name-question-help">
					
					<input type="hidden" name="texto_opcional_pregunta">
				</section>
			</div>
		</div>
		<div class="form-group">
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Número pregunta</label>
				<input type="number" name="numero_pregunta_encuesta" id="numero_pregunta_encuesta" class="form-control" min="1" value="<%- typeof numero_pregunta_encuesta != 'undefined' ? numero_pregunta_encuesta : '' %>">
			</div>
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Pregunta padre</label>
				<select name="cor_codigo_pregunta_encuesta" id="cor_codigo_pregunta_encuesta" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('formulario.pregunta.index')); ?>" data-initial-value="<%- typeof pregunta_padre != 'undefined' ? pregunta_padre : '' %>" data-param="<%- codigo_version_encuesta %>" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%">
				</select>
			</div>
		</div>
		<div class="form-group">
			<div id="options-question-father">
				
			</div>
		</div>
		<div class="form-group">
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Periodo pregunta</label>
				<select type="text" name="periodo_pregunta_encuesta" id="periodo_pregunta_encuesta" class="form-control">
					<option value="">Seleccione...</option>
					<?php $__currentLoopData = TuProyecto::getPastYears(3); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $key => $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
						<option value="<?php echo e($key); ?>" <%- typeof periodo_pregunta_encuesta != 'undefined' ? periodo_pregunta_encuesta == <?php echo e($key); ?> ? 'selected' : '' : '' %>><?php echo e($value); ?></option>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
				</select>
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<br>
				<div class="checkbox-inline">
					<label class="checkbox-inline">
						<input type="checkbox" name="puntaje_pregunta_encuesta" class="flat" <%- typeof puntaje_pregunta_encuesta != 'undefined' ? puntaje_pregunta_encuesta ? 'checked' : '' : '' %>> <strong>Pregunta con puntaje</strong>
					</label>
				</div>
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<br>
				<div class="checkbox-inline">
					<label class="checkbox-inline">
						<input type="checkbox" name="opcional_pregunta_encuesta" class="flat" <%- typeof opcional_pregunta_encuesta != 'undefined' ? opcional_pregunta_encuesta ? 'checked' : '' : 'checked' %>> <strong>Pregunta opcional</strong>
					</label>
				</div>
			</div>
		</div>
		<div class="form-group">
			<div class="col-md-12 col-sm-12 col-xs-12">
				<label>Tipo pregunta</label>
			  	<select class="select2_group form-control q-elements-content" name="tipo_pregunta_encuesta" id="tipo_pregunta_encuesta"  required>
					<option value="">Seleccione...</option>
					<?php $__currentLoopData = App\Models\Core\TipoPreguntaEncuesta::getTypesQuestion(); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $values): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
						<optgroup label="<?php echo e($values->nombre_tipo_pregunta_encuesta); ?>">
							<% if( <?php echo e($values->tipo_pregunta_encuesta); ?> == window._tp.typeQuestionSurvey['single'] || <?php echo e($values->tipo_pregunta_encuesta); ?> == window._tp.typeQuestionSurvey['multiple'] ){ %>
								<option value="<?php echo e("{$values->tipo_pregunta_encuesta}_"); ?>" <%- typeof tipo_pregunta_encuesta != 'undefined' ? tipo_pregunta_encuesta == <?php echo e($values->tipo_pregunta_encuesta); ?> ? 'selected' : '' : '' %>><?php echo e($values->nombre_tipo_pregunta_encuesta); ?></option>
							<% }else{ %>
								<?php $__currentLoopData = $values->campo_pregunta; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e("{$values->tipo_pregunta_encuesta}_{$value->codigo_tipo_campo_pregunta}"); ?>" <%- typeof tipo_campo_pregunta != 'undefined' ? tipo_campo_pregunta == <?php echo e($value->codigo_tipo_campo_pregunta); ?> ? 'selected' : '' : '' %>><?php echo e($value->nombre_tipo_campo_pregunta); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							<% } %>
						</optgroup>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			  	</select>
		  	</div>
	  	</div>
		<div class="form-group">
			<div class="col-md-12 col-sm-12 col-xs-12">
				<div class="type-question-field">
					
				</div>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="type-question-field-tpl">
		<div class="row">
			<div class="col-md-6 col-sm-12 col-xs-12">
				<% if( id == window._tp.typeQuestionField['singleText'] ){ %>
					<label>Máximo caracteres <small class="required">(opcional)</small></label>
				<% } %>
				<% if( id == window._tp.typeQuestionField['longText'] ){ %>
					<label>Máximo palabras <small class="required">(opcional)</small></label>
				<% } %>
				<input type="number" name="longitud_pregunta_encuesta" id="longitud_pregunta_encuesta" min="0" class="form-control" value="<%- typeof longitud_pregunta_encuesta != 'undefined' ? longitud_pregunta_encuesta : '' %>">
			</div>
		</div>
	</script>

	
	<script type="text/template" id="type-options-question-tpl">
		<fieldset class="well panel-section-form" name="fields_option_question" id="fields_option_question" data-parsley-group="fields_option_question">
			<div class="form-group">
				<div class="row">
					<div class="col-md-7 col-sm-5 col-xs-5">
						<label>Texto opción <span class="required">*</span></label>
						<input type="text" name="texto_opcion_encuesta" id="texto_opcion_encuesta" class="form-control">
					</div>
					<div class="col-md-3 col-sm-3 col-xs-3">
						<label>Puntaje opción</label>
						<input type="text" name="puntaje_opcion_encuesta" id="puntaje_opcion_encuesta" class="form-control">
					</div>
					<div class="col-md-2 col-sm-2 col-xs-2">
						<label>Orden opción</label>
						<input type="number" name="orden_opcion_encuesta" id="orden_opcion_encuesta" class="form-control" min="1">
					</div>
				</div>
			</div>
			<div class="form-group">
				<!-- <div class="row">
					<div class="col-md-12 col-sm-12 col-xs-12 pull-right"> -->
						<button type="button" class="btn btn-primary add-option pull-right no-margin" title="Agregar opción">
							<i class="fa fa-plus"></i> Agregar opción
						</button>
					<!-- </div> -->
				<!-- </div> -->
			</div>
			<div class="table-responsive editable">
				<table class="table table-hover" id="field-option"><!-- data table table-striped no-margin-->
					<thead>
						<tr>
							<th class="text-left">Texto opción </th>
							<th class="text-center">Puntaje opción </th>
							<th class="text-center">Número opción </th>
							<th class="text-center">Acción </th>
						</tr>
					</thead>
					<tbody>
						
					</tbody>
				</table>
			</div>
		</fieldset>
	</script>

	
	<script type="text/template" id="field-option-tpl">
		<td>
			<div>
				<%- texto_opcion_encuesta %>
			</div>
		</td>
		<td>
			<div class="text-center">
				<%- puntaje_opcion_encuesta %>
			</div>
		</td>
		<td>
			<div class="text-center">
				<%- orden_opcion_encuesta %>
			</div>
		</td>
		<td>
			<div class="text-center">
				<div class="btn-group tp_btn-group">
					<a class="dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
						<i class="fa fa-ellipsis-h"></i>
					</a>
					<ul class="dropdown-menu dropdown-menu-right" role="menu">
						<li>
							<a href="#" class="btn-inactive danger" title="Editar opción" data-option="<%- codigo_opcion_encuesta %>"><i class="fa fa-times"></i> Eliminar
							</a>
						</li>
					</ul>
				</div>
			</div>
		</td>
	</script>

	
	<script type="text/template" id="options-question-father-tpl">
		<div class="col-md-12 col-sm-12 col-xs-12">
			<label>Opciones padre</label>
			<ul class="list-checked-form no-bullet">
				<% _.each(data.get('opciones'), function (option) { %>
					<li>
						<div class="checkbox-inline">
							<label class="checkbox-inline">
								<input type="checkbox" name="opciones_padre" id="opciones_padre" <%- option.checked ? 'checked' : '' %> value="<%- option.codigo_opcion_encuesta %>" class="flat">
								<label for="opcion_<%- option.codigo_opcion_encuesta %>"><%- option.texto_opcion_encuesta %></label>
							</label>
						</div>
					</li>
				<% }) %>
			</ul>
		</div>
	</script>

	
	<script type="text/template" id="question-block-options-tpl">
		<div class="question-block-right">
			<ul class="list-checked-form">
				<li>
					<a href="#" class="edit-question" title="Editar opción" data-option=""><i class="fa fa-pencil"></i> Editar
					</a>
				</li>
				<!-- <li>
					<a href="#" class="move" title="Mover opción" data-option=""><i class="fa fa-arrows"></i> Mover
					</a>
				</li> -->
				<li>
					<a href="#" class="inactive" title="Editar opción" data-option=""><i class="fa fa-times"></i> Eliminar
					</a>
				</li>
			</ul>
		</div>
	</script>

	
	
	<?php echo $__env->make('form.questions.openquestion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	
	<?php echo $__env->make('form.questions.singlequestion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	
	<?php echo $__env->make('form.questions.multiplequestion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	
	<?php echo $__env->make('form.questions.uploaderquestion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	
	<?php echo $__env->make('form.questions.matrizquestion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>

<?php $__env->stopSection(); ?>

<?php echo $__env->make('form.form', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>