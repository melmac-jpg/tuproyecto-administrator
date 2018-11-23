<?php $__env->startSection('output.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel content-notification">
			<div class="x_title">
				<h2>Notificación</h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
						<a href="<?php echo e(route('notificacion.output.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content section_content">
				<div class="well">
					<?php echo Form::open(array('route' => null,'id' => 'form-output-notifications', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')); ?>

						<div class="row">
							<div class="col-lg-6 col-lg-offset-3 col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
								<label>Tipo <span class="required">*</span></label>
								<select type="text" name="tipo_notificacion" id="tipo_notificacion" class="form-control">
									<?php $__currentLoopData = $types; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $key => $type): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($key); ?>" <?php echo e(App\Models\Core\Notificacion::getTypeNotification('text') == $key ? 'selected' : ''); ?> ><?php echo e($type); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-6 col-lg-offset-3 col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
								
							</div>
						</div>
						<div class="row">						
							<div class="col-lg-6 col-lg-offset-3 col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
								<div id="type-notification">
									
								</div>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-6 col-lg-offset-3 col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
								<label>Destinatarios <span class="required">*</span></label>
								<select type="text" name="destinatarios_notificacion" id="destinatarios_notificacion" class="form-control">
									<?php $__currentLoopData = $addressees; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $key => $type): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($key); ?>" <?php echo e(App\Models\Core\Notificacion::getAddresseeNotification('global') == $key ? 'selected' : ''); ?> ><?php echo e($type); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>	
						</div>
						<br>
						<div class="row">
							<div class="col-lg-6 col-lg-offset-3 col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
								<div id="addressee-notification">
									
								</div>	
							</div>	
						</div>	
						<br>
						<div class="row">
							<div class="col-lg-6 col-lg-offset-3 col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12">
								<div id="section-channel-content">
									
								</div>
							</div>	
						</div>	
						<br>
						<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
							<button type="submit" class="btn btn-success btn-block">Notificar</button>
						</div>
					<?php echo Form::close(); ?>

				</div>
			</div>
		</div>
	</div>

	
	<script type="text/template" id="type-text-notification-tpl">
		<div id="section-text-notification">
			<div class="row">
				<div class="col-md-12 col-sm-12 col-xs-12">
					<label for="titulo_notificacion">Título <span class="required">*</span></label>
					<input type="text" id="titulo_notificacion" class="form-control" name="titulo_notificacion" data-parsley-maxlength="80" required>
				</div>
			</div>
			<div class="row">
				<div class="col-md-12 col-sm-12 col-xs-12">
					<label for="texto_notificacion">Texto <span class="required">*</span></label>
					<textarea name="texto_notificacion" id="texto_notificacion" required="required" class="form-control" data-parsley-maxlength="180" rows="3" required></textarea>
				</div>
			</div>
			<div class="row">
				<div class="col-md-12 col-sm-12 col-xs-12">
					<label for="url_notificacion">Url <span class="required">*</span></label>
					<input type="text" id="url_notificacion" class="form-control" name="url_notificacion" required>
				</div>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="type-module-notification-tpl">
		<div id="section-module-notification">
			<div class="row">
				<div class="col-md-6 col-sm-12 col-xs-12">
					<label>Módulo <span class="required">*</span></label>
					<select type="text" name="codigo_modulo" id="codigo_modulo" class="form-control">
						<option value="">Seleccione...</option>
						<?php $__currentLoopData = $modules; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
							<option value="<?php echo e($value->codigo_modulo); ?>"><?php echo e($value->nombre_modulo); ?></option>
						<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
					</select>
				</div>
				<div class="col-md-6 col-sm-12 col-xs-12">
					<div id="module-resource-notification">

					</div>
				</div>
			</div>
			<div class="row">
				<div class="col-md-12 col-sm-12 col-xs-12">
					<div id="notification-text">
						
					</div>
				</div>
			</div>		
		</div>
	</script>

	<script type="text/template" id="notification-text-tpl">
		<label for="texto_notificacion">Texto <span class="required">*</span></label>
		
		<% if(module_code == window._tp.getModule['calendar']) { %>
			<textarea name="texto_notificacion" id="texto_notificacion" required="required" class="form-control" data-parsley-maxlength="180" rows="3" required><?php echo transtp('text.calendar'); ?></textarea>
		<% } %>	

		<% if(module_code == window._tp.getModule['course']) { %>
			<textarea name="texto_notificacion" id="texto_notificacion" required="required" class="form-control" data-parsley-maxlength="180" rows="3" required><?php echo transtp('text.course'); ?></textarea>
		<% } %>	

		<% if(module_code == window._tp.getModule['blog']) { %>
			<textarea name="texto_notificacion" id="texto_notificacion" required="required" class="form-control" data-parsley-maxlength="180" rows="3" required><?php echo transtp('text.blog'); ?></textarea>
		<% } %>	

		<% if(module_code == window._tp.getModule['program']) { %>
			<textarea name="texto_notificacion" id="texto_notificacion" required="required" class="form-control" data-parsley-maxlength="180" rows="3" required><?php echo transtp('text.program'); ?></textarea>
		<% } %>	
		
	</script>	

	
	<script type="text/template" id="module-resource-calendar-tpl">
		<div id="section-content-resource">
			<label for="codigo_recurso_modulo">Eventos <span class="required">*</span></label>
			<select name="codigo_recurso_modulo" id="codigo_recurso_modulo" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull( Route.route('evento.search') ) %>" data-param="list" data-placeholder="Seleccione..." placeholder="Seleccione..." tyle="width: 100%">
			</select>
		</div>
	</script>

	
	<script type="text/template" id="module-resource-course-tpl">
		<div id="section-content-resource">
			<label for="codigo_recurso_modulo">Cursos <span class="required">*</span></label>
			<select name="codigo_recurso_modulo" id="codigo_recurso_modulo" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull( Route.route('curso.search') ) %>" data-param="list" data-placeholder="Seleccione..." placeholder="Seleccione..." tyle="width: 100%">
			</select>
		</div>
	</script>

	
	<script type="text/template" id="module-resource-blog-tpl">
		<div id="section-content-resource">
			<label for="codigo_recurso_modulo">Contenido <span class="required">*</span></label>
			<select name="codigo_recurso_modulo" id="codigo_recurso_modulo" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull( Route.route('contenido.search') ) %>" data-param="list" data-placeholder="Seleccione..." placeholder="Seleccione..." tyle="width: 100%">
			</select>
		</div>
	</script>

	
	<script type="text/template" id="module-resource-program-tpl">
		<div id="section-content-resource">
			<label for="codigo_recurso_modulo">Convocatoria <span class="required">*</span></label>
			<select name="codigo_recurso_modulo" id="codigo_recurso_modulo" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull( Route.route('convocatoria.search') ) %>" data-param="list" data-placeholder="Seleccione..." placeholder="Seleccione..." tyle="width: 100%">
			</select>
		</div>
	</script>

	<script type="text/template" id="addressee-notification-tpl">
		<div class="x_panel">
			<div id="users-search-toggle" class="well">
				
				<div class="row">
					<div class="col-md-5 col-sm-5 col-xs-12 form-group has-feedback">
						<div class="control-group">
							<div class="controls">
								<label>Correo electrónico <span class="required">*</span></label>
								<div class="input-prepend input-group">
									<span class="add-on input-group-addon tp_input-group-addon" data-title="Buscador de usuarios" data-field="correo_electronico_filter_data"><i class="fa fa-search"></i></span>
									<input type="email" name="correo_electronico" id="correo_electronico_filter_data" class="form-control correo_electronico_user" data-name="nombre_usuario_filter_data"/>
								</div>
							</div>
						</div>
					</div>
					<div class="col-md-6 col-sm-6 col-xs-10">
						<label>Nombre</label>
						<input type="text" name="nombre_usuario" id="nombre_usuario_filter_data" class="form-control" readonly>
					</div>
					<div class="col-md-1 col-sm-1 col-xs-2 tp_align-btn">
						<button type="submit" id="add-user-notification" class="btn btn-success btn-sm" data-field="correo_electronico_filter_data" title="Agregar usuario"><i class="fa fa-plus"></i></button>
					</div>
				</div>
				
			</div>
		
			<div id="wrapper-render-users">
				<div class="row">
					<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
						<div id="article-list">
							<ul id="list-content-article" class="list-unstyled msg_list browse-list-userchannel">
								
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	</script>	

	
	<script type="text/template" id="search-users-toggle-tpl">
		<div id="users-search-toggle" class="well">
			
			<div class="row">
				<div class="col-md-5 col-sm-5 col-xs-12 form-group has-feedback">
					<div class="control-group">
						<div class="controls">
							<label>Correo electrónico <span class="required">*</span></label>
							<div class="input-prepend input-group">
								<span class="add-on input-group-addon tp_input-group-addon" data-title="Buscador de usuarios" data-field="correo_electronico_filter_data"><i class="fa fa-search"></i></span>
								<input type="email" name="correo_electronico" id="correo_electronico_filter_data" class="form-control correo_electronico_user" data-name="nombre_usuario_filter_data"/>
							</div>
						</div>
					</div>
				</div>
				<div class="col-md-6 col-sm-6 col-xs-10">
					<label>Nombre</label>
					<input type="text" name="nombre_usuario" id="nombre_usuario_filter_data" class="form-control" readonly>
				</div>
				<div class="col-md-1 col-sm-1 col-xs-2 tp_align-btn">
					<button type="submit" id="add-user-notification" class="btn btn-success btn-sm" data-field="correo_electronico_filter_data" title="Agregar usuario"><i class="fa fa-plus"></i></button>
				</div>
			</div>
			
		</div>
	</script>

	
	<script type="text/template" id="form-users-modal-tpl">
		<div class="row">
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Correo electrónico</label>
				<input type="text" name="correo_electronico_datatable" id="correo_electronico_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Nombre</label>
				<input type="text" name="nombre_usuario_datatable" id="nombre_usuario_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Nickname</label>
				<input type="text" name="nickname_usuario_datatable" id="nickname_usuario_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Ciudad</label>
				<select name="codigo_ciudad_datatable" id="codigo_ciudad_datatable" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull(Route.route('ciudades.index'))%>" data-placeholder="Selecciona una ciudad" placeholder="Selecciona una ciudad"  style="width: 100%">
				</select>
			</div>
		</div>
		<br>
		<div class="text-center">
			<button type="button" class="btn btn-primary btn-search-user"> Buscar</button>
			<button type="button" class="btn btn-default btn-clear-user"> Limpiar</button>
		</div>
		<br>
		<div class="table-responsive">
			<table id="user-list-search-table" class="table table-striped table-bordered" data-page-length="15">
				<thead>
				<tr class="headings">
					<th class="column-title">Nombre</th>
					<th class="column-title">Nick Name</th>
					<th class="column-title">Correo</th>
					<th class="column-title">Ciudad</th>
				</tr>
				</thead>
				<tbody >
				<!-- Render view  -->
				</tbody>
			</table>
		</div>
	</script>

	<script type="text/template" id="user-notification-list-tpl">
		<% if(typeof(codigo_usuario) !== "undefined"){ %>
			<div class="row">
				<div class="col-md-10 col-sm-10 col-xs-9">
					<div class="tp_content-list">
						<a href="<%= window.Misc.urlFull( Route.route('usuario.show', {usuario: codigo_usuario }) ) %>" class="hover-list">
						  	<span class="image">
								<img src="<%= imagen_usuario %>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')" alt="img" />
						  	</span>
						  	<span>
								<span>
									<strong class="text-capitalize"><%- user_name.toLowerCase() %></strong>
								</span>
								<span class="message">
									<i class="fa fa-at"></i> <%- correo_electronico %><br>
									<div class="tp_hide-information">
										<i class="fa fa-user"></i> <%- nickname_usuario %>
									</div>
								</span>
							</span>
						</a>
					</div>
				</div>
				<div class="col-md-2 col-sm-2 col-xs-3">
					<div class="tp_button-group pull-right text-right">
						<div class="btn-group tp_btn-group">
							<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
								<i class="fa fa-ellipsis-v"></i>
							</button>
							<ul class="dropdown-menu dropdown-menu-right" role="menu">
								<li>
									<a href="#" title="Eliminar usuario" class="danger"><i class="fa fa-trash"></i> Eliminar</a>
								</li>
							</ul>
						</div>
						<% if(!_.isNull(nombre_ciudad)){ %>
							<div class="time tp_hide-information">
								<i class="fa fa-map-marker"></i> <%- nombre_ciudad %>
							</div>
						<% } %>
					</div>
				</div>
			</div>
		<% } %>
	</script>

	<script type="text/template" id="multiselect-channel-notification-tpl">
		<select multiple="multiple" class="defaultMulti my-select" id="channels" name="channels[]">
			<% _.each(channels, function (option) { %>
				<option value="<%- option.codigo_canal %>" ><%- option.nombre_canal %></option>
			<% }); %>
		</select>
	</script>

	<script type="text/template" id="confirm-notification-tpl">
		<p>¿Estás seguro de enviar esta notificación?</p>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('notification.output.output', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>