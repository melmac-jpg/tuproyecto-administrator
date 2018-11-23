<?php $__env->startSection('marketplace.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Producto</h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
						<a href="<?php echo e(route('marketplace.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<section id="marketplace-info" class="panel">
	                <div class="bs-example" data-example-id="simple-jumbotron">
	                    <div class="jumbotron">
							<div class="row">
								<div class="col-md-3 col-sm-6 col-xs-12">
									<div class="profile_img">
				                        <div id="crop-avatar">
				                            <!-- Current avatar -->
				                            <img class="img-responsive avatar-view" src="<?php echo e($producto->imagen_producto); ?>" alt="<?php echo e($producto->nombre_producto); ?>" />
				                        </div>
				                    </div>
			                    </div>
								<div class="col-md-8 col-sm-6 col-xs-12">
			                        <h3><strong><?php echo e($producto->nombre_producto); ?></strong></h3>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-md-12 col-sm-12 col-xs-12">
									<div class="text-justify">
										<span><?php echo e(strip_tags($producto->descripcion_producto)); ?></span>
									</div>
								</div>
							</div>
							<br>
							<div class="row">
								<div class="col-xs-2">
									<span>$<?php echo e(number_format($producto->precio_producto,0,',','.')); ?></span>
								</div>
								<div class="col-xs-2 text-right">
									<span>Estado: <?php echo e($producto->nombre_estado); ?></span>
								</div>
								<div class="col-xs-2 text-right">
									<span><i class="glyphicon glyphicon-thumbs-up"></i><?php echo e($producto->contador_like); ?></span>
								</div>
							</div>
	                    </div>
	                </div>
				</section>
			</div>
		</div>
	</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('marketplace.marketplace', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>