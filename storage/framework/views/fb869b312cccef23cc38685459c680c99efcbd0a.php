<?php $__env->startSection('mentor.content'); ?>
	<?php setlocale(LC_TIME,"es_ES"); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content tp_x_content">
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					<div class="x_title title">
						<ul class="nav navbar-right panel_toolbox">
							<li>
							<a href="<?php echo e($_SERVER['HTTP_REFERER']); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
					</div>
					<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
						<li role="presentation" class="active"><a href="#tab_mentoring" id="mentoring-tab" role="tab" data-toggle="tab" aria-expanded="true">Mentoría</a>
						</li>
						<li role="presentation"><a href="#tab_mentor" id="mentor-tab" role="tab" data-toggle="tab" aria-expanded="true">Mentor</a>
						</li>
						<li role="presentation"><a href="#tab_entrepreneur" id="mentors-tab" role="tab" data-toggle="tab" aria-expanded="false">Emprendedor</a>
						</li>
					</ul>
					<div id="myTabContent" class="tab-content">
				  		<div role="tabpanel" class="tab-pane fade active in" id="tab_mentoring" aria-labelledby="mentoring-tab">
							<div class="row">
								<div class="col-md-10 col-md-offset-1 col-sm-12 col-xs-12">
									<div class="x_content">
										<div class="row">
											<div class="col-md-6 col-sm-6 col-xs-12 profile_details">
												<div class="well profile_view">
													<div class="col-xs-12">
														<h4 class="brief"><i>Mentor</i></h4>
														<div class="left col-md-7 col-sm-6 col-xs-7">
															<h2><?php echo e($mentor->nombre_mentor); ?></h2>
															<ul class="list-unstyled tp_list-unstyled">
																<li><i class="fa fa-at"></i> <?php echo e($mentor->correo_electronico_mentor); ?></li>
																<li><i class="fa fa-user"></i> <?php echo e($mentor->nickname_mentor); ?></li>
																<li><i class="fa fa-star-half-empty"></i> <?php echo e($mentor->promedio_evaluacion_mentor); ?></li>
															</ul>
														</div>
														<div class="right col-md-5 col-sm-6 col-xs-5 text-center tp_content-image-profile">
															<img src="<?php echo e($mentor->imagen_mentor); ?>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')" alt="" class="img-circle img-responsive">
														</div>
													</div>
												</div>
											</div>
											<div class="col-md-6 col-sm-6 col-xs-12 profile_details">
												<div class="well profile_view">
													<div class="col-xs-12">
														<h4 class="brief"><i>Emprendedor</i></h4>
														<div class="left col-md-7 col-sm-6 col-xs-7">
															<h2><?php echo e($mentor->nombre_emprendedor); ?></h2>
															<ul class="list-unstyled tp_list-unstyled">
																<li><i class="fa fa-at"></i> <?php echo e($mentor->correo_electronico_emprendedor); ?></li>
																<li><i class="fa fa-user"></i> <?php echo e($mentor->nickname_emprendedor); ?></li>
																<li><i class="fa fa-star-half-empty"></i> <?php echo e($mentor->promedio_evaluacion_emprendedor); ?></li>
															</ul>
														</div>
														<div class="right col-md-5 col-sm-6 col-xs-5 text-center tp_content-image-profile">
															<img src="<?php echo e($mentor->imagen_emprendedor); ?>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')" alt="" class="img-circle img-responsive">
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="row">
											<div class="col-md-6 col-sm-6 col-xs-12">
												<div class="x_panel">
													<p class="text-justify">
														<?php echo e($mentor->descripcion_asesoria); ?>

													</p>
													<div class="clearfix"></div>
													<h3 class="brief"><i><strong>Documentos adjuntos:</strong></i></h3>
													<ul class="list-unstyled msg_list">
														<?php $__currentLoopData = $attached; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
															<li>
																<a href="<?php echo e($value->direccion_adjunto); ?>"><i class="fa fa-download"></i> <?php echo e(mb_strimwidth($value->nombre_adjunto, 0, 25, "...")); ?>

																	<span>
																		<span class="time"><?php echo e(strftime("%B %d %Y, %l:%M %p", strtotime($value->fecha_adjunto))); ?></span>
																	</span>
																</a>
															</li>
														<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
													</ul>
												</div>
											</div>
											<div class="col-md-6 col-sm-6 col-xs-12">
												<div id="wrapper-sale-agreement-discussion" class="panel panel-default" data-validate="true">
													<div class="panel-body">
														<?php echo $__env->make('public.noresults', ['message' => 'No hay comentarios'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
														<section id="discussion-posts-wrap" class="">
															
														</section>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>

						</div>
				  		<div role="tabpanel" class="tab-pane fade" id="tab_mentor" aria-labelledby="mentor-tab">
							<?php if(!is_null($evaluationAdviser)): ?>
								<div class="col-md-8 col-md-offset-2 col-sm-12 col-xs-12">
									<div class="row">
										<div class="col-md-12 col-sm-12 col-xs-12">
											<ul id="items-purchase-evaluation" class="list-unstyled">
												<?php $__currentLoopData = $evaluationAdviser->respuestaevalasesoria; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $adviser): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
													<li>
														<div class="clearfix">
															<span><strong><?php echo e($adviser->nombre_item_general_mentoria); ?></strong></span>
															<div class="pull-right stars-rating stars-30 readonly disabled">
																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_5" <?php if($adviser->evaluacion_item_asesoria == 5): ?> checked <?php endif; ?> value="5"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_5" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_4" <?php if($adviser->evaluacion_item_asesoria == 4): ?> checked <?php endif; ?> value="4"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_4" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_3" <?php if($adviser->evaluacion_item_asesoria == 3): ?> checked <?php endif; ?> value="3"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_3" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_2" <?php if($adviser->evaluacion_item_asesoria == 2): ?> checked <?php endif; ?> value="2"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_2" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_1" <?php if($adviser->evaluacion_item_asesoria == 1): ?> checked <?php endif; ?> value="1"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($adviser->codigo_item_general_mentoria); ?>_1" class="label-terms"><i class="fa fa-star"></i></label>
															</div>
														</div>
													</li>
													<br>
												<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
											</ul>
										</div>
									</div>
									<div class="ln_solid"></div>
									<div class="row col-equal-height align-bottom">
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label>Comentario Evaluación Asesoría:</label>
											<p><?php echo e($evaluationAdviser->evaluacionasesoria->comentario_evaluacion_asesoria); ?></p>
										</div>
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label>Tipo comentario:</label>
											<p><?php echo e($evaluationAdviser->evaluacionasesoria->nombre_tipo_come_eval); ?></p>
										</div>
									</div>
								</div>
							<?php endif; ?>
						</div>
				  		<div role="tabpanel" class="tab-pane fade" id="tab_entrepreneur" aria-labelledby="mentors-tab">
							<?php if(!is_null($evaluationEntrepreneur)): ?>
								<div class="col-md-8 col-md-offset-2 col-sm-12 col-xs-12">
									<div class="row">
										<div class="col-md-12 col-sm-12 col-xs-12">
											<ul id="items-purchase-evaluation" class="list-unstyled">
												<?php $__currentLoopData = $evaluationEntrepreneur->respuestaevalasesoria; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $entrepreneur): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
													<li>
														<div class="clearfix">
															<span><strong><?php echo e($entrepreneur->nombre_item_general_mentoria); ?></strong></span>
															<div class="pull-right stars-rating stars-30 readonly disabled">
																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_5" <?php if($entrepreneur->evaluacion_item_asesoria == 5): ?> checked <?php endif; ?> value="5"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_5" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_4" <?php if($entrepreneur->evaluacion_item_asesoria == 4): ?> checked <?php endif; ?> value="4"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_4" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_3" <?php if($entrepreneur->evaluacion_item_asesoria == 3): ?> checked <?php endif; ?> value="3"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_3" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_2" <?php if($entrepreneur->evaluacion_item_asesoria == 2): ?> checked <?php endif; ?> value="2"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_2" class="label-terms"><i class="fa fa-star"></i></label>

																<input type="radio" name="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>" id="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_1" <?php if($entrepreneur->evaluacion_item_asesoria == 1): ?> checked <?php endif; ?> value="1"  disabled="disabled" class="check-star">
																<label for="evaluacion_item_asesoria_<?php echo e($entrepreneur->codigo_item_general_mentoria); ?>_1" class="label-terms"><i class="fa fa-star"></i></label>
															</div>
														</div>
													</li>
													<br>
												<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
											</ul>
										</div>
									</div>
									<div class="ln_solid"></div>
									<div class="row col-equal-height align-bottom">
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label>Comentario Evaluación Asesoría:</label>
											<p><?php echo e($evaluationEntrepreneur->evaluacionasesoria->comentario_evaluacion_asesoria); ?></p>
										</div>
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label>Tipo comentario:</label>
											<p><?php echo e($evaluationEntrepreneur->evaluacionasesoria->nombre_tipo_come_eval); ?></p>
										</div>
									</div>
								</div>
							<?php endif; ?>
						</div>
					</div>
                </div>
            </div>
        </div>
    </div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('mentor.mentor', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>