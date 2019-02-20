<?php $__env->startSection('content'); ?>

	<section id="report-seguimiento-convocatoria-wrapper">
		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Reporte seguimiento convocatoria</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<?php if(session('message')): ?>
						    <div class="alert alert-info">
						        <?php echo e(session('message')); ?>

						    </div>
						<?php endif; ?>
					  	<div class="well">
			                <?php echo Form::open(['route' => 'reportes.seguimiento.index','id' => 'form-tracing-filter', 'class' =>'']); ?>

								<div class="row">
									<div class="col-md-4 col-md-offset-4 col-sm-4 col-sm-offset-4 form-group">
										<label>Convocatoria</label>
										<select name="convocatoria" id="convocatoria" class="form-control select-convocatoria" required data-placeholder="Selecciona una convocatoria" placeholder="Selecciona una convocatoria">
											<option value="">Selecciona una convocatoria</option>
											<?php $__currentLoopData = App\Models\Core\Convocatoria::getProgramList(); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>

												<option value="<?php echo e($value->key); ?>"><?php echo e($value->value); ?></option>
											<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
										</select>
									</div>
								</div>
								<div class="row">
							    	<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
	                      				<button type="submit" class="btn btn-success btn-block">Generar</button>
									</div>
                    			</div>
							<?php echo Form::close(); ?>

                		</div>
	           		</div>
        		</div>
    		</div>
		</div>
	</section>

<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>