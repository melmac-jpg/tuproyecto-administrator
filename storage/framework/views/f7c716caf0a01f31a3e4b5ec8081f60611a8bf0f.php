<?php $__env->startSection('category.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Categoría <small>Lista</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div id="category-filter-content" class="well">
					<?php echo Form::open(array('route' => null,'id' => 'category-filter', 'class' =>'form-horizontal')); ?>

						<div class="row">
							<div class="col-md-4 col-md-offset-2 col-sm-4 col-xs-12">
								<label>Nombre</label>
								<input type="text" name="nombre_categoria_canal" id="nombre_categoria_canal" class="form-control">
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
							<a href="<?php echo e(route('comunidad.categoria.create')); ?>" class="btn btn-success btn-create">Crear</a>
						</div>
					<?php echo Form::close(); ?>

				</div>
				<br/>
				<div class="table-responsive">
					<table id="category-list-search-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title">Nombre</th>
							<th class="column-title">Acción</th>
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
<?php $__env->stopSection(); ?>

<?php echo $__env->make('comunity.category.category', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>