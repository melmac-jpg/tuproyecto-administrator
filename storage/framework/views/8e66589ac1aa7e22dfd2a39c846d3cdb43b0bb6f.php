<?php $__env->startSection('users.content'); ?>
	

	
    <div class="col-md-12 col-sm-12 col-xs-12">
        <div class="x_panel">
            <div class="x_title">
            	<h2>Vista <small>Usuario</small></h2>
        		<ul class="nav navbar-right panel_toolbox">
                  	<li>
                  		<a href="<?php echo e(route('usuario.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
                  	</li>
                </ul>
            	<div class="clearfix"></div>
            </div>
            <div class="x_content">
				<div class="col-md-3 col-sm-3 col-xs-12 profile_left">
                  	<div class="profile_img">
                        <div id="crop-avatar">
							<!-- Current avatar -->
							<img class="img-responsive avatar-view" src="<?php echo e($user->imagen_usuario); ?>" alt="<?php echo e($user->user_fullname); ?>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')">
						</div>
					</div>
					<h3><?php echo e(ucwords( strtolower($user->user_fullname) )); ?></h3>

					<ul class="list-unstyled user_data">
						<li>
							<i class="fa fa-user user-profile-icon"></i> <?php echo e($user->nickname_usuario); ?>

						</li>
						<li>
							<i class="fa fa-map-marker user-profile-icon"></i> <?php echo e($user->direccion_usuario); ?>

						</li>
						<li>
							<i class="fa fa-briefcase user-profile-icon"></i> <?php echo e($user->profesion_usuario); ?>

						</li>
						<li class="m-top-xs">
							<i class="fa fa-at user-profile-icon"></i>
							<a href="mailto:<?php echo e($user->correo_electronico); ?>" target="_top"><?php echo e($user->correo_electronico); ?></a>
						</li>
						<li>
							<i class="fa fa-calendar user-profile-icon"></i> <?php echo e(date( 'j F, Y', strtotime($user->fecha_nacimiento_usuario) )); ?>

						</li>
						<li>
							<i class="fa fa-phone user-profile-icon"></i> <?php echo e($user->telefono_usuario); ?>

						</li>
						<li>
							<i class="fa fa-mobile user-profile-icon"></i> <?php echo e($user->movil_usuario); ?>

						</li>
					</ul>
				</div>
			  	<div class="col-md-9 col-sm-9 col-xs-12">
					<div class="" role="tabpanel" data-example-id="togglable-tabs">
				  		<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
							<li role="presentation" class="active"><a href="#roles" id="roles-tab" role="tab" data-toggle="tab" aria-expanded="true">Roles</a>
							</li>
							<li role="presentation"><a href="#activities" id="activities-tab" role="tab" data-toggle="tab" aria-expanded="true">Actividad</a>
							</li>
				  		</ul>
				  		<div id="myTabContent" class="tab-content">
							<div role="tabpanel" class="tab-pane fade active in" id="roles" aria-labelledby="roles-tab">
							  	<!-- start user roles -->
								<div id="multiple-select">

								</div>
							  	<!-- end user roles -->
			  				</div>
							<div role="tabpanel" class="tab-pane fade" id="activities" aria-labelledby="activities-tab">
							  	<!-- start activities log -->
								<div id="activities-log">
									
								</div>
							  	<!-- end activities log -->
			  				</div>
						</div>
					</div>
				</div>
            </div>
        </div>
    </div>

	<script type="text/template" id="multiselect-tpl">
		<select multiple="multiple" class="keepOrder my-select" id="my-select" name="my-select[]" data-route="usuario.rol" data-params='{"rol":0}' data-id="<%- codigo_usuario %>">
			<% _.each(roles, function (option) { %>
				<option value="<%- option.id %>" <%- option.comparator ? 'selected' : '' %> ><%- option.title %></option>
			<% }); %>
		</select>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('users.user', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>