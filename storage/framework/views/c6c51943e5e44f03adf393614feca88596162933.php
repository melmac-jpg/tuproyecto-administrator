<?php $__env->startSection('channel.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Canal <small>Lista</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div id="channel-filter-content" class="well">
					<?php echo Form::open(array('route' => null,'id' => 'channel-filter', 'class' =>'form-horizontal')); ?>

						<div class="row">
							<div class="col-md-4 col-md-offset-2 col-sm-4 col-xs-12">
								<label>Nombre</label>
								<input type="text" name="nombre_canal" id="nombre_canal" class="form-control">
							</div>
							<div class="col-md-4 col-sm-4 col-xs-12">
								<label>Estado</label>
								<select type="text" name="codigo_estado" id="codigo_estado" class="form-control">
									<option value="">Seleccione...</option>
									<?php $__currentLoopData = $states; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $state): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
										<option value="<?php echo e($state->codigo_estado); ?>"><?php echo e(ucfirst( strtolower($state->nombre_estado) )); ?></option>
									<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
								</select>
							</div>
						</div>
						<br>
						<div class="text-center">
							<button type="button" class="btn btn-primary btn-search"> Buscar</button>
							<button type="button" class="btn btn-default btn-clear"> Limpiar</button>
							<a href="<?php echo e(route('comunidad.canal.create')); ?>" class="btn btn-success btn-create">Crear</a>
						</div>
					<?php echo Form::close(); ?>

				</div>
				<br/>
				<div class="table-responsive">
					<table id="channel-list-search-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title">Nombre</th>
							<th class="column-title">Descripción</th>
							<th class="column-title text-center">Acciones</th>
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

	
	<script type="text/template" id="buttons-action-tpl">
		<div class="btn-group tp_btn-group">
			<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
				<i class="fa fa-ellipsis-v"></i>
			</button>
			<ul class="dropdown-menu dropdown-menu-right" role="menu">
				<%  if(full.codigo_estado == window._tp.getState['inactive']) { %>
					<li><a href="#" class="btn-active success" data-action="activar" data-id="<%- full.codigo_canal %>" data-inscribed="<%- full.contador_inscritos %>" data-name="<%- full.nombre_canal %>" data-state="<%- full.codigo_estado %>"><i class="fa fa-power-off"></i> Activar</a>
					</li>
				<% }

				if(full.codigo_estado == window._tp.getState['active']) { %>
					<li><a href="#" class="btn-inactive danger" data-action="inactivar" data-id="<%- full.codigo_canal %>" data-inscribed="<%- full.contador_inscritos %>" data-name="<%- full.nombre_canal %>" data-state="<%- full.codigo_estado %>"><i class="fa fa-power-off"></i> Inactivar</a>
					</li>
				<% } %>
				<li class="divider"></li>
				<li>
					<a href="<%- window.Misc.urlFull( Route.route('comunidad.canal.edit', {canal: full.codigo_canal}) ) %>" title="Editar canal"><i class="fa fa-pencil"></i> Editar
					</a>
				</li>
			</ul>
		</div>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('comunity.channel.channel', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>