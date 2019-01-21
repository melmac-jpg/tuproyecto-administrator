<?php $__env->startSection('advisory.content'); ?>
	<div class="row">
		<div class="col-xs-12">
			<div class="x_panel">
				<div class="x_title">
					<h2>Mentor</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
						<a href="<?php echo e($_SERVER['HTTP_REFERER']); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<div class="row">
					<div class="col-md-10 col-md-offset-1 col-sm-12 col-xs-12">
						<div class="x_content">
							<div class="row">
								<div class="col-md-6 col-md-offset-3 col-sm-6 col-sm-offset-3 col-xs-12 profile_details">
		                          	<div class="well profile_view">
		                            	<div class="col-xs-12">
		                              		<h4 class="brief"><i><strong>MENTOR</strong></i></h4>
		                              		<div class="left col-md-7 col-sm-6 col-xs-7">
		                                		<h2><?php echo e($advisory->nombre_usuario); ?></h2>
				                                <ul class="list-unstyled tp_list-unstyled">
				                                  	<li><i class="fa fa-at"></i> <?php echo e($advisory->correo_electronico); ?></li>
				                                  	<li><i class="fa fa-user"></i> <?php echo e($advisory->nickname_usuario); ?></li>
													<li>
														<a href="<?php echo e($advisory->linkedin_usuario); ?>" title="Linkedin" class="<?php echo e($advisory->linkedin_usuario ? 'linkedin' : 'disabled'); ?>" target="_blank"><i class="fa fa-linkedin" ></i> linkedin</a>
													</li>
													<li><i class="fa fa-star-half-empty"></i> <?php echo e($advisory->promedio_evaluacion_mentor); ?></li>
													<?php if(isset($advisory->attached_curriculum)): ?>
														<li><a href="<?php echo e($advisory->attached_curriculum); ?>">
																<i class="fa fa-download"></i> Hoja de vida
															</a>
														</li>
													<?php else: ?>
														<h5><em>No se ha adjuntado hoja de vida</em></h5>
													<?php endif; ?>
				                                </ul>
		                              		</div>
		                              		<div class="right col-md-5 col-sm-6 col-xs-5 text-center tp_content-image-profile">
		                                		<img src="<?php echo e($advisory->imagen_usuario); ?>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')" alt="" class="img-circle img-responsive">
		                              		</div>
		                            	</div>
		                          	</div>
		                        </div>
		                	</div>
							<div class="row">
								<div class="col-md-6 col-sm-6 col-xs-12">
									<div class="x_panel">
										<h3 class="brief"><i><strong>En qué puedo ayudar</strong></i></h3>
										<p class="text-justify">
											<?php echo e($advisory->forma_ayuda_mentoria); ?>

										</p>
										<div class="clearfix"></div>
										<h3 class="brief"><i><strong>Mi experiencia</strong></i></h3>
										<p class="text-justify">
											<?php echo e(strip_tags($advisory->experiencia_usuario)); ?>

										</p>
										<div class="clearfix"></div>
										<h3 class="brief"><i><strong>Nivel de desarrollo</strong></i></h3>
										<ul class="to_do">
											<?php $__currentLoopData = App\Models\Core\EtapaProyecto::getStages(); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $key => $stage): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
												<?php if( array_key_exists ($key, $advisory->stage_mentoring) ): ?>
													<li><i class="glyphicon glyphicon-ok green"></i> <strong><?php echo e($stage->nombre_etapa_proyecto); ?>:</strong> <?php echo e($stage->descripcionetapa_proyecto); ?></li>
												<?php endif; ?>
											<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
										</ul>
			                		</div>
		                		</div>
								<div class="col-md-6 col-sm-6 col-xs-12">
									<div class="x_panel">
										<h3 class="brief"><i><strong>Especialidades (áreas de experiencia)</strong></i></h3>
										<ul class="to_do">
											<?php $__currentLoopData = $advisory->specialties; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
												<li><?php echo e($value->nombre_especialidad); ?></li>
											<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
										</ul>
										<div class="clearfix"></div>
										<h3 class="brief"><i><strong>Sectores económicos (industrias)</strong></i></h3>
										<ul class="to_do">
											<?php $__currentLoopData = $advisory->economic_sector_person; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
												<li><?php echo e($value->nombre_sector_economico); ?></li>
											<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
										</ul>
			                		</div>
		                		</div>
		                	</div>
		                </div>
                	</div>
                </div>
            </div>
        </div>
    </div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('mentor.advisory.advisory', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>