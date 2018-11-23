<?php $__env->startSection('content'); ?>
	<section id="marketplaces-wrapper">
		<section id="marketplaces-evaluation-content">
			<div class="row">
				<div class="col-md-12 col-sm-12 col-xs-12">
					<div class="x_panel">
						<div class="x_title">
							<h2>Detalle <small>Evaluación</small></h2>
							<ul class="nav navbar-right panel_toolbox">
								<li>
									<a href="<?php echo e(route('marketplace.transacciones.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
								</li>
							</ul>
							<?php if($purchase->acuerdo_producto): ?>
								<div class="row">
									<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
										<h4 class="agreement_name_product"><?php echo e($purchase->nombre_producto); ?></h4>
										<strong class="text-uppercase">Vendedor:</strong> <?php echo e($purchase->nombre_vendedor); ?>

										<br>
										<strong class="text-uppercase">Comprador: </strong> <?php echo e($purchase->nombre_comprador); ?>

										<br>
										<strong class="text-uppercase">Fecha Compra: </strong> <?php echo e($purchase->fecha_compra); ?>

										<br>
										<?php if(  $purchase->fecha_acuerdo_aceptacion_compra ): ?>
											<strong class="text-uppercase">Fecha aceptación: </strong> <?php echo e($purchase->fecha_acuerdo_aceptacion_compra); ?>

											<br>
										<?php endif; ?>
										<strong class="text-uppercase">Valor Compra: </strong> $ <?php echo e(number_format($purchase->valor_total_compra, 0,'.','.')); ?>

									</div>
								</div>
							<?php endif; ?>
							<div class="clearfix"></div>
						</div>
						<div class="x_content">
							<div class="" role="tabpanel" data-example-id="togglable-tabs">
								<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
									<?php if($purchase->acuerdo_producto): ?>
										<li role="presentation" class="active">
											<a href="#tab_agreement_deliverables" role="tab" id="deliverables-tab" data-toggle="tab" aria-expanded="true">Entregables</a>
										</li>
									<?php endif; ?>
									<li role="presentation" class="<?php echo e(!$purchase->acuerdo_producto ? 'active' : ''); ?>">
										<a href="#tab_agreement_evaluacion" role="tab" id="evaluation-tab" data-toggle="tab" aria-expanded="true"><?php echo e(transtp('evaluation.tabs.evaluation')); ?></a>
									</li>
									<li role="presentation">
										<a href="#tab_agreement_proveedor" role="tab" id="evaluation-tab" data-toggle="tab" aria-expanded="false"><?php echo e(transtp('evaluation.tabs.provider')); ?></a>
									</li>
									<li role="presentation">
										<a href="#tab_agreement_comprador" role="tab" id="evaluation-tab" data-toggle="tab" aria-expanded="false"><?php echo e(transtp('evaluation.tabs.entreprenaur')); ?></a>
									</li>
								</ul>
								<div id="myTabContent" class="tab-content">
									<div role="tabpanel" class="tab-pane fade <?php echo e($purchase->acuerdo_producto ? 'active in' : ''); ?>" id="tab_agreement_deliverables" aria-labelledby="profile-tab">
										<div id="wrapper-sale-agreement-deliverables" class="panel panel-default">
											<!-- Tab panes -->
											<div class="tab-content">
												<div class="tab-pane active" id="entregables">
													<!-- Table deliverable agreement-->
													<div class="row">
														<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
															<div class="table-responsive">
																<table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
																	<thead>
																		<tr>
																			<th colspan="100%" class="text-center">Entregables</th>
																		</tr>
																		<tr>
																			<th class="text-left">Entregables acordados</th>
																			<th class="text-right">Adjuntos</th>
																		</tr>
																	</thead>
																	<tbody>
																		<?php $__currentLoopData = $entregables; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $entregable): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
																			<tr>
																				<td class="text-justify text-left" >
																					<?php echo e($entregable->descripcion_entregable); ?>

																				</td>
																				<td class="text-right" >
																					<?php if( $entregable->direccion_adjunto != null): ?>
																						<a href="<?php echo e($entregable->direccion_adjunto); ?>"> <?php echo e($entregable->nombre_adjunto); ?> <span class="glyphicon glyphicon-download-alt" aria-hidden="true"></span></a>
																					<?php endif; ?>
																				</td>
																			</tr>
																		<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
																	</tbody>
																</table>
															</div>
														</div>
													</div>

													<div class="row">
														<div class="col-md-12 col-sm-12 col-xs-12 text-center">
															<div id="wrapper-action-deliverables">
																
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
									<div role="tabpanel" class="tab-pane fade <?php echo e(!$purchase->acuerdo_producto ? 'active in' : ''); ?>" id="tab_agreement_evaluacion" aria-labelledby="profile-tab">
										<div id="wrapper-sale-agreement-discussion" class="panel panel-default">
											<!-- Tab panes -->
											<div class="tab-content">
												<div class="tab-pane active" id="evaluacion">
													<div class="form-group tp_form-group">
														<div class="row">
															<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
																<div class="panel-marketplace-purchase-evaluation panel-content radius">
																	<div class="row">
																		<div class="col-md-12">
																			<div class="wrap-icon-marketplace text-center">
																				<span class="marketplace-circle circle-reflex-bottom">
																					<i class="mdi mdi-star"></i>
																				</span>
																			</div>
																			<div class="description-content text-center">
																				<h5 class="lighter-header sky-blue-text title-info">Calificación de la compra</h5>
																				<p>Nos gustaría saber si salió todo bien. Tu comentario es muy importante para el resto de los usuarios.</p>
																			</div>
																		</div>
																	</div>

																	<div class="content-data-list content-data-products-evaluation">
																		<div class="row">
																			<div class="col-md-12">
																				<ul id="tp_list-content-article" class="list-unstyled msg_list browse-list-program">
																					<li>
																						<div id="tp_article-left-box">
																							<div class="row">
																								<div class="col-xs-4 col-lg-2">
																									<div class="image-list">
																										<a class="image-thumb">
																											<img src="<?php echo e($purchase->imagen_producto); ?>" title="<?php echo e($purchase->nombre_producto); ?>" alt="<?php echo e($purchase->nombre_producto); ?>" />
																										</a>
																									</div>
																								</div>
																								<div class="col-xs-8 col-lg-10">
																									<div class="content-item-list">
																										<div class="inner-content-list">
																											<h5 class="title-item-list ellipsis">
																												<a class="hover-list"><?php echo e($purchase->nombre_producto); ?>

																												</a>
																											</h5>
																											<p class="description-project-item text-justify ellipsis"><?php echo e($purchase->resumen_producto); ?></p>
																											<ul class="list-inline data-inline-list">
																												<li>
																													<div class="accountant-item-list">
																														<strong> $ <?php echo e(number_format($purchase->valor_total_compra,0,',','.')); ?></strong>
																													</div>
																												</li>
																											</ul>
																										</div>
																									</div>
																								</div>
																							</div>
																						</div>
																					</li>
																				</ul>
																			</div>
																		</div>
																	</div>

																	<div id="wrapper-form-evaluation">
																		
																	</div>
																</div>
															</div>
														</div>
													</div>
													<!-- end Table deliverable agreement -->
												</div>
											</div>
											<div class="clearfix"></div>
										</div>
									</div>
									<div role="tabpanel" class="tab-pane fade" id="tab_agreement_proveedor" aria-labelledby="profile-tab">
										<div class="row">
											<?php if(!is_null($proveedor)): ?>
											<div class="col-md-8 col-sm-12 col-xs-12 col-md-offset-2">
												<div class="row">
													<div class="col-md-12">
														<dl id="items-purchase-evaluation" class="list-unstyled">
															<?php $__currentLoopData = $proveedor->respuestaevalcompra; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $seller): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
																<dt><?php echo e($seller->nombre_item_evaluacion_compra); ?></dt>
																<dd>
																	<div class="clearfix">
																		<p class="pull-left"><?php echo e($seller->descripcion_item_eval_compra); ?></p>
																		<div class="pull-right stars-rating stars-30 readonly disabled">
																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_5" value="5" <?php if($seller->valor_respuesta_eval_compra == 5): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_5" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_4" value="4" <?php if($seller->valor_respuesta_eval_compra == 4): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_4" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_3" value="3" <?php if($seller->valor_respuesta_eval_compra == 3): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_3" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_2" value="2" <?php if($seller->valor_respuesta_eval_compra == 2): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_2" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_1" value="1" <?php if($seller->valor_respuesta_eval_compra == 1): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_1" class="label-terms"><i class="fa fa-star"></i></label>
																		</div>
																	</div>
																</dd>
															<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
														</dl>

													</div>
												</div>
												<div class="ln_solid"></div>
												<div class="row col-equal-height align-bottom">
													<div class="col-md-12">
														<label>Comentario Evaluación Compra:</label>
														<p><?php echo e($proveedor->evaluacioncompra->cometario_evaluacion_compra); ?></p>
													</div>
												</div>
											</div>
										<?php else: ?>
											<div class="col-md-12 text-center">
												<span>No hay resultados.</span>
											</div>
										<?php endif; ?>
										</div>
									</div>
									<div role="tabpanel" class="tab-pane fade" id="tab_agreement_comprador" aria-labelledby="profile-tab">
										<div class="row">
											<?php if(!is_null($comprador)): ?>
											<div class="col-md-8 col-sm-12 col-xs-12 col-md-offset-2">
												<div class="row">
													<div class="col-md-12">
														<dl>
															<?php $__currentLoopData = $comprador->respuestaevalcompra; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $seller): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
																<dt><?php echo e($seller->nombre_item_evaluacion_compra); ?></dt>
																<dd>
																	<div class="clearfix">
																		<p class="pull-left"><?php echo e($seller->descripcion_item_eval_compra); ?></p>
																		<div class="pull-right stars-rating stars-30 readonly disabled">
																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_5" value="5" <?php if($seller->valor_respuesta_eval_compra == 5): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_5" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_4" value="4" <?php if($seller->valor_respuesta_eval_compra == 4): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_4" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_3" value="3" <?php if($seller->valor_respuesta_eval_compra == 3): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_3" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_2" value="2" <?php if($seller->valor_respuesta_eval_compra == 2): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_2" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>" id="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_1" value="1" <?php if($seller->valor_respuesta_eval_compra == 1): ?> checked <?php endif; ?> disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_<?php echo e($seller->codigo_item_evaluacion_compra); ?>_1" class="label-terms"><i class="fa fa-star"></i></label>
																		</div>
																	</div>
																</dd>
															<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
														</dl>
													</div>
												</div>
												<div class="ln_solid"></div>
												<div class="row col-equal-height align-bottom">
													<div class="col-md-12">
														<label>Comentario Evaluación Compra:</label>
														<p><?php echo e($comprador->evaluacioncompra->cometario_evaluacion_compra); ?></p>
													</div>
												</div>
											</div>
											<?php else: ?>
												<div class="col-md-12 text-center">
													<span>No hay resultados.</span>
												</div>
											<?php endif; ?>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			
			<?php echo $__env->yieldContent('marketplace.evaluation.templates'); ?>
		</section>
	</section>

	
	<script type="text/template" id="comment-refused-deliverables-tpl">
		<label>Describa el por qué se hace la devolución de los entregables. <span class="required">*</span></label>
		<textarea id="comment_refused_deliverables" required="required" class="form-control" name="comment_refused_deliverables" data-parsley-trigger="keyup"></textarea>
	</script>

	
	<script type="text/template" id="comment-approve-deliverables-tpl">
		<p>¿Está seguro de aprobar estos entregables?</p>
	</script>

	
	<script type="text/template" id="button-action-deliverables-tpl">
		<% if(codigo_estado == window._tp.getState['confirmed'] && state_agreement == window._tp.getStateAgreement['to_finalize']) { %>
			<button class="btn btn-success btn-approve">Aceptar</button>
			<button class="btn btn-danger btn-refused">Rechazar</button>
		<% } %>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>