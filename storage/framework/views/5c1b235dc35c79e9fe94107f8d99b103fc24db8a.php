<?php $__env->startSection('promotion.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Promociones</h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div class="well">
					<?php echo Form::open(array('route' => null,'id' => 'form-promotions-filter', 'class' =>'form-horizontal')); ?>

						<div class="row">
							<div class="col-md-3 col-md-offset-3 col-sm-6 col-xs-12">
								<label>Correo</label>
								<input type="email" name="correo_electronico" id="correo_electronico" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Estado</label>
								<select name="codigo_estado" id="codigo_estado" class="form-control">
									<option value="">Selecciona una opción</option>
									<?php if(isset($states)): ?>
										<?php $__currentLoopData = $states; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
											<option value="<?php echo e($value->codigo_estado); ?>"><?php echo e(ucfirst(strtolower($value->nombre_estado))); ?></option>
										<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
									<?php endif; ?>
								</select>
							</div>
						</div>
						<br>
						<div class="row">
							<div class="col-md-4 col-md-offset-4 text-center">
								<button type="submit" class="btn btn-primary btn-search">Buscar</button>
								<button type="button" class="btn btn-default btn-clear">Limpiar</button>
							</div>
						</div>
					<?php echo Form::close(); ?>

				</div>
				<br/>

				<!-- start promotions -->
				<div class="table-responsive">
					<table id="promotions-marketplace-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
							<tr>
								<th>Id Promoción</th>
								<th>Nombre</th>
								<th>Correo</th>
								<th>Estado</th>
								<th class="text-center">Acción</th>
							</tr>
						</thead>
						<tbody >
							<!-- Render view  -->
						</tbody>
					</table>
				</div>
				<!-- end promotions -->
			</div>
		</div>
	</div>

	
	<script type="text/template" id="buttons-action-tpl">
		<div class="btn-group tp_btn-group">
			<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
				<i class="fa fa-ellipsis-v"></i>
			</button>
			<ul class="dropdown-menu dropdown-menu-right" role="menu">
				<% if(full.codigo_estado == window._tp.getState['pending']) { %>
					<li><a href="#" class="btn-approve" data-action="aprobar" data-id="<%- full.codigo_promocion %>" data-name="<%- full.tipo %>" data-state="<%- full.codigo_estado %>"><i class="fa fa-check"></i> Aprobar</a>
					</li>
					<li><a href="#" class="btn-back" data-action="rechazar" data-id="<%- full.codigo_promocion %>" data-name="<%- full.tipo %>" data-state="<%- full.codigo_estado %>"><i class="fa fa-close"></i> Rechazar</a>
					</li>
				<% } %>
			</ul>
		</div>
	</script>

	
	<script type="text/template" id="active-confirm-tpl">
		<p>¿Estás seguro de <strong><%- action %></strong> <%- tipo %> <strong><%- codigo_promocion %></strong>?</p>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('marketplace.promotion.promotion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>