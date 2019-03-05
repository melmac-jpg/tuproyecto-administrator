<?php $__env->startSection('users.content'); ?>
    
    
    <script type="text/template" id="user-list-tpl">
        <div class="col-md-12 col-sm-12 col-xs-12">
            <div class="x_panel">
                <div class="x_title">
                    <h2>Usuarios <small>Lista</small></h2>
                    <div class="clearfix"></div>
                </div>
                <div class="x_content">
					<?php if(session('message')): ?>
						<div class="alert alert-info">
							<?php echo e(session('message')); ?>

						</div>
					<?php endif; ?>
					<div class="well">
						<?php echo Form::open(array('route' => null, 'id' => 'form-user-filter', 'class' =>'')); ?>

						<div class="row">
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Nombre</label>
								<input type="text" name="nombre_usuario" id="nombre_usuario" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Correo</label>
								<input type="text" name="correo_electronico" id="correo_electronico" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Nick Name</label>
								<input type="text" name="nickname_usuario" id="nickname_usuario" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Municipio</label>
								<select name="codigo_ciudad" id="codigo_ciudad" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('ciudades.index')); ?>" data-param="user_city" data-placeholder="Seleccione..."  placeholder="Seleccione..." style="width: 100%">
								</select>
							</div>

						</div>
						<div class="row">
							<div class="col-md-12">
								<div class="text-center">
									<button type="button" class="btn btn-primary btn-search"> Buscar</button>
									<button type="button" class="btn btn-default btn-clear"> Limpiar</button>
									<?php if( Auth::user()->ability('admin,super-admin', 'create', ['module'  => '/usuario']) ): ?>
                                        <a href="<?php echo e(route('usuario.create')); ?>" class="btn btn-success"> Crear</a>
                                    <?php endif; ?>
									<?php if( Auth::user()->ability('admin,super-admin', 'export', ['module'  => '/usuario']) ): ?>
										<button type="button" class="btn btn-info data-export"> Exportar</button>
									<?php endif; ?>
								</div>
							</div>
						</div>
						<?php echo Form::close(); ?>

					</div>
					<br/>
                    <div class="table-responsive">
                        <table id="user-list-search-table" class="table table-striped table-bordered" data-page-length="15">
                            <thead>
                            <tr class="headings">
                                <th class="column-title">Nombre</th>
								<th class="column-title">Nick Name</th>
                                <th class="column-title">Correo</th>
								<th class="column-title">Fecha de Nacimiento</th>
                                <th class="column-title">Municipio</th>
                                <th class="column-title">Fecha de Aceptación de Términos</th>
                            </tr>
                            </thead>
                            <tbody >
                            <!-- Render view  -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('users.user', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>