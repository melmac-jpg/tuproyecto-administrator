<?php $__env->startSection('course.content'); ?>
	<div class="row">
		<div class="col-xs-12">
			<div class="x_panel">
				<div class="x_title">
					<h2>Curso</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
						<a href="<?php echo e($_SERVER['HTTP_REFERER']); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<div class="x_content">
					<div class="row">
						<div class="col-md-3 col-sm-3 col-xs-12 profile_left">
			               	<div class="profile_img">
			                 	<div id="crop-avatar">
									<img class="img-responsive avatar-view" src="<?php echo e($course->imagen_curso); ?>" style="width: 100%; height: auto;">
								</div>
							</div>
						</div>
						<div class="col-md-9 col-sm-9 col-xs-12">
							<div class="row">
								<div class="col-md-9 col-sm-9 col-xs-12">
									<h3 class="text-left"><strong><?php echo e($course->nombre_curso); ?></strong></h3>
									<ul class="list-unstyled user_data">
										<li>
											<?php if($course->codigo_orientacion_curso == App\Models\Aprende\OrientacionCurso::courseOrientation('internal')): ?>
												<i class="fa fa-users"></i> Total inscritos <strong> <?php echo e($course->contador_inscritos); ?> </strong>
											<?php endif; ?>
										</li>
										<li class="m-top-xs">
											<i class="fa fa-external-link user-profile-icon"></i>
											<a class="target-link" href='<?php echo e($course->codigo_orientacion_curso == App\Models\Aprende\OrientacionCurso::courseOrientation('internal') ? urlPlatform("/aprende/$course->url_tipo_curso/$course->nombre_categoria_curso/$course->url_curso") : $course->url_externa_curso); ?>' target="_blank"><?php echo e($course->nombre_curso); ?></a>
										</li>
									</ul>
								</div>
							</div>
							<div class="row">
								<div class="col-md-9 col-sm-9 col-xs-12">
									<p class="text-justify"><?php echo $course->descripcion_curso; ?></p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('course.course', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>