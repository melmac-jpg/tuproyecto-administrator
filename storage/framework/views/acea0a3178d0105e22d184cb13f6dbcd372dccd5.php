<?php $__env->startSection('content'); ?>

	<section id="report-monitoreo-12-wrapper">
		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Reporte único</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<?php if(session('message')): ?>
						    <div class="alert alert-info">
						        <?php echo e(session('message')); ?>

						    </div>
						<?php endif; ?>
					  	<div class="well">
			                <?php echo Form::open(['route' => 'reportes.monitoreo.store','id' => 'form-assignment-filter', 'class' =>'']); ?>

							    <div class="row">
							    	<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12  text-center">
	                      				<button type="submit" class="btn btn-block btn-success">Generar</button>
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