<?php $__env->startSection('promotion.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2><?php echo e($type); ?></h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
					<a href="<?php echo e($_SERVER['HTTP_REFERER']); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div class="well">
					<div class="row">
						<div class="col-md-8 col-md-offset-2 text-center">
							<div class="x_panel">
								<div class="row">
									<div class="col-md-12 text-left">
										<img src="<?php echo e($promotion->imagen_promocion); ?>" style="width: 100%; height: auto;">
									</div>
								</div>
								<br>
								<div class="row">
									<div class="col-md-6 text-left">
										<span><strong>Fecha inicio:</strong> <?php echo e($promotion->fecha_inicio_promocion); ?></span>
									</div>
									<div class="col-md-6 text-left">
										<span><strong>Fecha fin:</strong> <?php echo e($promotion->fecha_fin_promocion); ?></span>
									</div>
								</div>
								<br>
								<div class="row">
									<div class="col-md-12 text-left">
										<span><strong>Descripción:</strong> <?php echo e($promotion->descripcion_promocion); ?></span>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="row">
						<div class="col-md-8 col-md-offset-2 text-center">
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('marketplace.promotion.promotion', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>