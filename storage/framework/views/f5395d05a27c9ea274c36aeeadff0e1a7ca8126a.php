<?php $__env->startSection('course.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Cursos <small>Lista</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div id="content-form-course-filter" class="well">
					<?php echo Form::open(array('route' => null,'id' => 'form-course-filter', 'class' =>'form-horizontal')); ?>

						<div class="row">
							<div class="col-md-4 col-sm-6 col-xs-12">
								<label>Título</label>
								<input type="text" name="nombre_curso" id="nombre_curso" class="form-control">
							</div>
							<div class="col-md-4 col-sm-6 col-xs-12">
								<label>Tipo</label>
								<select type="text" name="tipo_curso" id="tipo_curso" class="form-control">
									<option value="">Seleccione...</option>
									<?php $__currentLoopData = $courseTypes; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $courseType): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($courseType->codigo_tipo_curso); ?>"><?php echo e($courseType->nombre_tipo_curso); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>
							<div class="col-md-4 col-sm-6 col-xs-12">
								<label>Categoría</label>
								<select type="text" name="codigo_categoria_curso" id="codigo_categoria_curso" class="form-control">
									<option value="">Seleccione...</option>
									<?php $__currentLoopData = $courseCategories; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $courseCategory): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($courseCategory->codigo_categoria_curso); ?>"><?php echo e($courseCategory->nombre_categoria_curso); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>
							<div class="col-md-4 col-sm-6 col-xs-12">
								<label>Privacidad</label>
								<select type="text" name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control">
									<option value="">Seleccione...</option>
									<?php $__currentLoopData = $privacyContent; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($value->id); ?>"><?php echo e($value->text); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>
							<div class="col-md-4 col-sm-6 col-xs-12">
								<label>Estado</label>
								<select type="text" name="codigo_estado" id="codigo_estado" class="form-control">
									<option value="">Seleccione...</option>
									<?php $__currentLoopData = $states; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $state): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($state->codigo_estado); ?>" ><?php echo e(ucfirst(strtolower($state->nombre_estado))); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>
						</div>
						<br>
						<div class="text-center">
							<button type="button" class="btn btn-primary btn-search">Buscar</button>
							<button type="button" class="btn btn-default clean-filters">Limpiar</button>
							<a href="<?php echo e(route('curso.create')); ?>" class="btn btn-success btn-create">Crear</a>
						</div>
					<?php echo Form::close(); ?>

				</div>
				<br/>

				<!-- start courses -->
				<ul class="inline-list-grid">
					<li>
						<div class="wrap-result-count">
							
						</div>
					</li>
					<li>
						<div class="wrap-pagination">
							
						</div>
					</li>
				</ul>
				<div id="article-list">
					<?php echo $__env->make('public.noresults', ['message' => 'No hay resultados.'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
					<ul id="tp_list-content-article" class="list-unstyled msg_list browse-list-course">
						
					</ul>
                </div>
				<ul class="inline-list-grid">
					<li>
						<div class="wrap-result-count">
							
						</div>
					</li>
					<li>
						<div class="wrap-pagination">
							
						</div>
					</li>
				</ul>
				<!-- end courses -->
			</div>
		</div>
	</div>

	<script type="text/template" id="course-list-tpl">
		<div id="tp_article-left-box" class="hover_item">
			<div class="row">
				<div class="col-xs-4 col-lg-2">
					<div class="image-list">
						<a href="<%= window.Misc.urlFull( Route.route('curso.show', {curso: codigo_curso }) ) %>" class="image-thumb">
							<img src="<%= imagen_curso %>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.no_image')); ?>')" alt="img" />
						</a>
					</div>
				</div>
				<div class="col-xs-8 col-lg-10">
					<div class="content-item-list">
						<div class="inner-content-list">
							<h5 class="title-item-list ellipsis">
								<a href="<%= window.Misc.urlFull( Route.route('curso.show', {curso: codigo_curso }) ) %>" title="Ver curso" class="hover-list"><%- nombre_curso %>
								</a>
							</h5>
							<p class="description-project-item text-justify ellipsis"><%- descripcion_curso %></p>
						</div>
						<div class="tp_btn-content-edit pull-right text-right">
							<div class="btn-group tp_btn-group">
								<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
									<i class="fa fa-ellipsis-v"></i>
								</button>
								<ul class="dropdown-menu dropdown-menu-right" role="menu">
									<% if(codigo_estado == window._tp.getState['inactive']) { %>
										<li><a href="#" class="btn-active" data-value="activar"><i class="fa fa-power-off"></i> Activar</a>
										</li>
									<% } %>

									<% if(codigo_estado == window._tp.getState['active']) { %>
										<li><a href="#" class="btn-inactive" data-value="inactivar"><i class="fa fa-power-off"></i> Inactivar</a>
										</li>
									<% } %>
									<li class="divider"></li>
		                        	<li>
										<a href="<%= window.Misc.urlFull(Route.route('curso.edit', {curso: codigo_curso}) ) %>" title="Editar curso"><i class="fa fa-pencil"></i> Editar
										</a>
		                        	</li>
		                      	</ul>
		                    </div>
							<div class="tp_article-list time text-right">
								<%- moment(fecha_apertura_curso).format("L") %>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('course.course', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>