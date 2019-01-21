<?php $__env->startSection('article.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Contenido</h2>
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
								<div>
									<img src="<?php echo e($content->imagen_contenido); ?>" style="width: 100%; height: auto;">
								</div>
								<div>
									<h3 class="text-left"><strong><?php echo e($content->nombre_contenido); ?></strong></h3>
								</div>
								<br>
								<div>
									<p class="text-justify"><?php echo $content->texto_contenido; ?></p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('article.article', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>