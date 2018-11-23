<?php $__env->startSection('marketplace.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content tp_x_content">
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					<div class="x_title title">
						<ul class="nav navbar-right panel_toolbox">
							<li>
								<a href="<?php echo e(route('entidad.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
					</div>
					<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
                    	<li role="presentation" class="active"><a href="#tab_project" id="project-tab" role="tab" data-toggle="tab" aria-expanded="true">Proyecto</a>
                        </li>
                        <li role="presentation"><a href="#tab_mentors" role="tab" id="mentors-tab" data-toggle="tab" aria-expanded="false">Mentores</a>
                        </li>
                  	</ul>
					<div id="myTabContent" class="tab-content">
				  		<div role="tabpanel" class="tab-pane fade active in" id="tab_project" aria-labelledby="home-tab">
							<div class="x_content">
								<section id="marketplace-info" class="panel">
					                <div class="bs-example" data-example-id="simple-jumbotron">
					                    <div class="jumbotron">
											<div class="row">
												<div class="col-md-3 col-sm-6 col-xs-12">
													<div class="profile_img">
								                        <div id="crop-avatar">
								                            <img class="img-responsive avatar-view" src="<?php echo e($entityBuild->imagen_usuario); ?>" alt="<?php echo e($entityBuild->nombre_usuario); ?>" />
								                        </div>
								                    </div>
							                    </div>
												<div class="col-md-8 col-sm-6 col-xs-12">
						                        	<h3><strong><?php echo e($entityBuild->nombre_usuario); ?></strong></h3>
												</div>
											</div>
											<br>
											<div class="row">
												<div class="col-md-12 col-sm-12 col-xs-12">
													<div class="text-justify">
														<span><?php echo e($entityBuild->biografia_usuario); ?></span>
													</div>
												</div>
											</div>

											<div class="content-btn-view-more">
												<a href='' class='activity-view-more'>Mostrar historial de actividad</a>
											</div>

											<!-- start activities log -->
											<div id="activities-log">
												<?php echo $__env->make('public.noresults', ['message' => 'No hay resultados.'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
												
											</div>
											<!-- end activities log -->
					                    </div>
					                </div>
								</section>
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_mentors" aria-labelledby="profile-tab">
							<div class="x_content">
								<div id="user-filter-content" class="well">
									<?php echo Form::open(array('route' => null,'id' => 'user-filter', 'class' =>'form-horizontal')); ?>

										<div class="row">
											<div class="col-md-4 col-md-offset-2 col-xs-12">
												<label>Correo electrónico</label>
												<input type="text" name="correo_electronico" id="user_correo_electronico" class="form-control">
											</div>
											<div class="col-md-4 col-xs-12">
												<label>Nombre</label>
												<input type="text" name="nombre_usuario" id="user_nombre_usuario" class="form-control">
											</div>
										</div>
										<br>
										<div class="text-center">
											<button type="button" class="btn btn-primary btn-search"> Buscar</button>
											<button type="button" class="btn btn-default clean-filters"> Limpiar</button>
											<button type="button" class="btn btn-success btn-add"> Agregar</button>
										</div>
									<?php echo Form::close(); ?>

								</div>
							</div>
							<div class="row">
								<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
									<div id="search-users-toggle">
										
									</div>
								</div>
							</div>
							<div id="wrapper-render-users">
								<div class="row">
									<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
										<!-- start user -->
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
											<ul id="list-content-article" class="list-unstyled msg_list browse-list-user">
												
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
										<!-- end user -->
									</div>
								</div>
                        	</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	
	<script type="text/template" id="search-users-toggle-tpl">
		<div class="x_content">
			<div id="users-search-toggle" class="well">
				<?php echo Form::open(array('route' => null, 'id' => 'form-user', 'class' => 'form-horizontal', 'data-parsley-validate' =>'')); ?>

				<div class="row">
					<div class="col-md-4 col-sm-4 col-xs-12 form-group has-feedback">
						<div class="control-group">
							<div class="controls">
								<label>Correo electrónico mentor</label>
								<div class="input-prepend input-group">
									<span class="add-on input-group-addon tp_input-group-addon" data-title="Buscador de usuarios" data-field="correo_electronico_mentor_filter_data"><i class="fa fa-search"></i></span>
									<input type="email" name="correo_electronico" id="correo_electronico_mentor_filter_data" class="form-control correo_electronico_user" data-name="nombre_mentor_filter_data" data-role="mentor"/>
								</div>
							</div>
						</div>
					</div>
					<div class="col-md-3 col-sm-3 col-xs-12">
						<label>Nombre mentor</label>
						<input type="text" name="nombre_mentor" id="nombre_mentor_filter_data" class="form-control" readonly>
					</div>
					<div class="col-md-4 col-sm-4 col-xs-10">
						<label>Tema</label>
						<select name="codigo_tipo_asesoria" id="codigo_tipo_asesoria" class="form-control" required>
							<option value="">Seleccione...</option>
							<?php $__currentLoopData = $mentorThemes; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $type): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
								<option value="<?php echo e($type->codigo_tipo_asesoria); ?>"><?php echo e($type->nombre_tipo_asesoria); ?></option>
							<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
						</select>
					</div>
					<div class="col-md-1 col-sm-1 col-xs-2 tp_align-btn">
						<button type="submit" class="btn btn-success btn-sm" data-field="correo_electronico_filter_data" title="Agregar usuario"><i class="fa fa-plus"></i></button>
					</div>
				</div>
				<?php echo Form::close(); ?>

			</div>
		</div>
	</script>

	<script type="text/template" id="user-mentor-list-tpl">
		<% if(typeof(codigo_mentor) !== "undefined"){ %>
			<div class="row">
				<div class="col-md-10 col-sm-10 col-xs-9">
					<div class="tp_content-list">
						<a href="<%= window.Misc.urlFull( Route.route('usuario.show', {usuario: codigo_mentor }) ) %>" class="hover-list">
						  	<span class="image">
								<img src="<%= imagen_mentor %>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')" alt="img" />
						  	</span>
						  	<span>
								<span>
									<strong class="text-capitalize"><%- nombre_mentor.toLowerCase() %></strong>
								</span>
								<span class="message">
									<i class="fa fa-at"></i> <%- correo_mentor %><br>
									<div class="tp_hide-information">
										<i class="fa fa-user"></i> <%- nickname_mentor %>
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
								<% if(codigo_estado == window._tp.getState['pending']){ %>
									<li>
										<a href="#" title="Eliminar usuario" data-action="eliminar" data-id="<%- codigo_asesoria %>" data-name="<%- nombre_mentor %>" data-state="<%- codigo_estado %>" class="danger"><i class="fa fa-trash"></i> Eliminar</a>
									</li>
								<% }else{ %>
									<li>
										<a>No se puede remover este mentor</a>
									</li>
								<% } %>
							</ul>
						</div>
						<% if(!_.isEmpty(ciudad_mentor)){ %>
							<div class="time tp_hide-information">
								<i class="fa fa-map-marker"></i> <%- ciudad_mentor %>
							</div>
						<% } %>
					</div>
				</div>
			</div>
		<% } %>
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

	
	<script type="text/template" id="confirm-mentoring-tpl">
		<p>¿Estás seguro de <strong><%- action %></strong> el mentor <strong><%- nombre_mentor %></strong> de este proyecto?</p>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('marketplace.marketplace', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>