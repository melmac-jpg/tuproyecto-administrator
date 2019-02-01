<?php $__env->startSection('event.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content" id="section-content">
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					<?php if(isset($event)): ?>
					<div class="x_title title">
						<ul class="nav navbar-right panel_toolbox">
							<li>
								<a href="<?php echo e(route('evento.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
					</div>
                    <ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
                    	<li role="presentation" class="active"><a href="#tab_event" id="event-tab" role="tab" data-toggle="tab" aria-expanded="true">Evento</a>
                        </li>
                        <li role="presentation"><a href="#tab_organizers" role="tab" id="organizers-tab" data-toggle="tab" aria-expanded="false">Organizadores</a>
                        </li>
                        <li role="presentation"><a href="#tab_paticipants" role="tab" id="paticipants-tab" data-toggle="tab" aria-expanded="false">Participantes</a>
                        </li>
                        <li role="presentation"><a href="#tab_assist-control" role="tab" id="assist-control-tab" data-toggle="tab" aria-expanded="false">Control asistencia</a>
                        </li>
                        <li role="presentation"><a href="#tab_sessions" role="tab" id="sessions-tab" data-toggle="tab" aria-expanded="false">Sesiones</a>
                        </li>
                        <li role="presentation"><a href="#tab_benefits" role="tab" id="benefits-tab" data-toggle="tab" aria-expanded="false">Beneficios</a>
                        </li>
                        <li role="presentation"><a href="#tab_guests" role="tab" id="guests-tab" data-toggle="tab" aria-expanded="false">Invitados</a>
                        </li>
						<?php if( Auth::user()->ability('super-admin,admin', 'view,create,remove', ['module'  => '/contenidocanal']) ): ?>
	                        <li role="channel"><a href="#tab_channels" role="tab" id="channels-tab" data-toggle="tab" aria-expanded="false">Canales</a>
	                        </li>
						<?php endif; ?>
						<li role="seo"><a href="#tab_seo" id="seo-tab" role="tab" data-toggle="tab" aria-expanded="true">SEO</a>
						</li>
                  	</ul>
					<?php else: ?>
						<div class="x_title">
							<h2>Evento</h2>
							<ul class="nav navbar-right panel_toolbox">
								<li>
									<a href="<?php echo e(route('evento.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
								</li>
							</ul>
							<div class="clearfix"></div>
						</div>
					<?php endif; ?>
					<div id="myTabContent" class="tab-content">
				  		<div role="tabpanel" class="tab-pane fade active in" id="tab_event" aria-labelledby="event-tab">
							<div class="well">
								<?php echo Form::open(array('route' => null,'id' => 'form-event', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')); ?>

									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Nombre <span class="required">*</span></label>
											<input type="text" name="nombre_evento" id="nombre_evento" class="form-control" value="<?php echo e((isset($event)) ? $event->nombre_evento : ''); ?>" required data-parsley-maxlength="100">
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Fecha inicio <span class="required">*</span></label>
											<input type="text" name="fecha_evento" id="fecha_evento" class="form-control datepicker"  data-inputmask="'mask':'9999-99-99'" value="<?php echo e((isset($event)) ? $event->fecha_evento : ''); ?>" required>
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Hora inicio</label>
											<div class="form-group">
								                <div class='input-group date datetimepicker'>
								                    <input type='text' class="form-control" name="hora_inicio_evento" id="hora_inicio_evento" value="<?php echo e((isset($event)) ? $event->hora_inicio_evento : ''); ?>"/>
								                    <span class="input-group-addon">
								                        <i class="glyphicon glyphicon-time"></i>
								                    </span>
								                </div>
								            </div>
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Fecha fin</label>
											<input type="text" name="fecha_fin_evento" id="fecha_fin_evento" class="form-control datepicker"  data-inputmask="'mask':'9999-99-99'" value="<?php echo e((isset($event)) ? $event->fecha_fin_evento : ''); ?>" >
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Hora fin</label>
											<div class="form-group">
												<div class='input-group date datetimepicker'>
													<input type='text' class="form-control" name="hora_fin_evento" id="hora_fin_evento" value="<?php echo e((isset($event)) ? $event->hora_fin_evento : ''); ?>"/>
													<span class="input-group-addon">
														<i class="glyphicon glyphicon-time"></i>
													</span>
												</div>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Lugar</label>
											<input type="text" name="lugar_evento" id="lugar_evento" class="form-control" value="<?php echo e((isset($event)) ? $event->lugar_evento : ''); ?>" >
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Url evento organizador</label>
											<input type="text" name="url_evento_organizador" id="url_evento_organizador" class="form-control" value="<?php echo e((isset($event)) ? $event->url_evento_organizador : ''); ?>" >
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Calendario <span class="required">*</span></label>
											<select type="text" name="codigo_calendario" id="codigo_calendario" class="form-control" required>
												<option value="">Seleccione...</option>
												<?php $__currentLoopData = $calendars; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $calendar): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
													<option value="<?php echo e($calendar->codigo_calendario); ?>" <?php if(isset($event) && $calendar->codigo_calendario == $event->codigo_calendario): ?> selected <?php endif; ?> ><?php echo e($calendar->nombre_calendario); ?></option>
												<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
											</select>
										</div>
									</div>
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Tipo <span class="required">*</span></label>
											<select type="text" name="codigo_tipo_evento_calendario" id="codigo_tipo_evento_calendario" class="form-control" required>
												<option value="">Seleccione...</option>
												<?php $__currentLoopData = $eventType; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
													<option value="<?php echo e($value->codigo_tipo_evento_calendario); ?>" <?php if(isset($event) && $value->codigo_tipo_evento == $event->codigo_tipo_evento): ?> selected <?php endif; ?>><?php echo e($value->nombre_tipo_evento); ?></option>
												<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Ciudad <span class="required">*</span></label>
											<select name="codigo_ciudad" id="codigo_ciudad" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('ciudades.index')); ?>" data-placeholder="Selecciona una ciudad" placeholder="Selecciona una ciudad" data-initial-value="<?php echo e((isset($event)) ? $event->codigo_ciudad : ''); ?>" required>
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Privacidad contenido <span class="required">*</span></label>
											<select type="text" name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control" required>
												<option value="">Seleccione...</option>
												<?php $__currentLoopData = $privacyContent; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
													<option value="<?php echo e($value->id); ?>" <?php if(isset($event) && $value->id == $event->codigo_privacidad_contenido): ?> selected <?php endif; ?>><?php echo e($value->text); ?></option>
												<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
											</select>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12 col-xs-12">
											<label>Descripción <span class="required">*</span></label>
											<textarea name="resumen_evento" id="resumen_evento" class="form-control" data-parsley-maxlength="255" value="<?php echo e(isset($event) ? $event->resumen_evento : ''); ?>" required><?php echo e(isset($event) ? $event->resumen_evento : ''); ?></textarea>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12">
											<label>Imagen</label>
											<div class="x_panel">
												
												<div id="wrap-event-uploader-tocrop" class="content-area-crop-image">
													<div class="row __fx-main-content">
														<div class="col-xs-12 col-md-6 __fx-column">
															<h5 class="green">Ajustar la imagen:</h5>
															<div class="clearfix">
																<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
																<div id="uploader-event-image" class="uploader-event-img iuc__image-uploader">
																	<!-- Render image uploader -->
																</div>
															</div>
															<div id="image-crop-event" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
																<img id="img-event-tocrop" src="<?php echo e(isset($event) ? $event->imagen_evento : ''); ?>" class="iuc__image-to-crop" />
															</div>
														</div>
	
														<div class="col-xs-12 col-md-6 __fx-column">
															<h5 class="green">Vista previa:</h5>
															<p class="">Tamaño real de la imagen (780px X 520px)</p>
															<div id="preview-event-img" class="iuc__content-image-preview" style="width:100%">
																<img id="event-preview-tocrop" src="" class="" />
															</div>
														</div>
													</div>
	
													<input type="hidden" name="imagen_evento" value="<?php echo e(isset($event) ? $event->imagen_evento : ''); ?>" >
													<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
												</div>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12 form-group">
											<label>Contenido <span class="required">*</span></label>
											<section id="event-project-editor">
												
												<input type="hidden" name="descripcion_evento" value="<?php echo e((isset($event)) ? $event->descripcion_evento : ''); ?>" required>
											</section>
										</div>
									</div>
									<br>
									<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
										<button type="submit" class="btn btn-success btn-block"><?php echo e((isset($event)) ? 'Editar' : 'Guardar'); ?></button>
									</div>
								<?php echo Form::close(); ?>

							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_organizers" aria-labelledby="organizers-tab">
							<div id="wrapper-render-organizers">
								<?php echo Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-add-organizers-event', 'data-parsley-validate' => '') ); ?>

									<div class="row">
										<div class="col-xs-12">
											<div class="form-group">
												<!-- Table themes course -->
												<fieldset class="well panel-section-form" name="fields_organizers-event" id="fields_organizers-event">
													<div class="form-group">
														<div class="row">
															<div class="col-md-12 col-xs-12" >
																<div class="x_panel">
																	<div class="row">
																		<div class="col-md-4 col-md-offset-4 col-sm-11 col-xs-9">
																			<label>Organizadores <span class="required">*</span></label>
																			<select name="codigo_patrocinador" id="codigo_patrocinador" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('patrocinador.index')); ?>"  data-placeholder="Seleccione..." placeholder="Seleccione..." data-param="list" style="width: 100%">
																			</select>
																		</div>
																		<div class="col-md-1 col-sm-1 col-xs-2">
																			<div class="round-button">
																				<div class="round-button-circle">
																					<a href="" title="Crear organizador" class="round-button">
																						<i class="fa fa-plus"></i>
																					</a>
																				</div>
																			</div>
																		</div>
																	</div>
																	<br>
																	<div class="text-center">
																		<button type="submit" class="btn btn-success" title="Agregar organizador"><i class="fa fa-plus"></i> Agregar</button>
																	</div>
																</div>
															</div>
														</div>
														<div class="row">
															<div class="col-md-12 col-xs-12" >
																<div class="x_panel">
																	<div class="row">
																		<div class="col-md-6 col-md-offset-3 col-xs-12" >
																			<div class="x_panel">
																				<div class="row">
																					<div class="col-md-10 col-sm-10 col-xs-9">
																						<h4 class="panel-title">
																							<strong>Nombre</strong>
																						</h4>
																					</div>
																					<div class="col-md-2 col-sm-2 col-xs-3">
																						<h4 class="panel-title text-center">
																							<strong>Acción</strong>
																						</h4>
																					</div>
																				</div>
																			</div>
																			<div class="">
																			  	<ul class="to_do">
																					
																				</ul>
																			</div>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
												</fieldset>
												<!-- end Table themes coruse-->
											</div>
										</div>
									</div>
								<?php echo Form::close(); ?>

							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_paticipants" aria-labelledby="paticipants-tab">
							<div id="participants-event-grid">
								
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_assist-control" aria-labelledby="assist-control-tab">
							<div id="assist-control-event-grid">
								
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_sessions" aria-labelledby="sessions-tab">
							<div id="wrapper-render-sessions">
								<div class="row">
									<div class="col-xs-12">
										<div class="form-group">
											<!-- Table event sessions -->
											<fieldset class="well panel-section-form" name="fields_themes_course" id="fields_themes_course">
												<div class="form-group">
													<div class="row">
														<div class="col-md-12 col-xs-12" >
															<div class="x_panel">
																<div class="text-left">
																	<button id="add-event-session" class="btn btn-primary btn-sm"><i class="fa fa-plus"></i> Agregar</button>
																</div>
																<br>
																<div class="dd" id="nestable">
																	<ol class="dd-list">
																		
																	</ol>
																</div>
															</div>
														</div>
													</div>
												</div>
											</fieldset>
											<!-- end Table event sessions -->
										</div>
									</div>
								</div>
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_benefits" aria-labelledby="benefits-tab">
							<div id="wrapper-render-benefits">
								<?php echo Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-add-benefits-event', 'data-parsley-validate' => '') ); ?>

								<div class="row">
									<div class="col-xs-12">
										<div class="form-group">
											<!-- Table themes course -->
											<fieldset class="well panel-section-form" name="fields_benefits-event" id="fields_benefits-event">
												<div class="form-group">
													<div class="row">
														<div class="col-md-12 col-xs-12" >
															<div class="x_panel">
																<div class="row">
																	<div class="col-md-4 col-md-offset-3 col-sm-11 col-xs-9">
																		<label>Beneficios <span class="required">*</span></label>
																		<select name="codigo_beneficio_evento" id="codigo_beneficio_evento" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('beneficio.index')); ?>" data-placeholder="Seleccione un beneficio" placeholder="Seleccione un beneficio" style="width: 100%">
																		</select>
																	</div>
																	<div class="col-md-2 col-sm-3 col-xs-12 tp_align-btn">
																		<button type="submit" class="btn btn-success btn-sm" title="Agregar beneficio"><i class="fa fa-plus"></i></button>
																		<button type="button" class="btn btn-default btn-sm btn-create-benefit" data-title="Crear beneficio" title="Crear beneficio"> Crear</button>
																	</div>
																</div>
															</div>
														</div>
													</div>
													<div class="row">
														<div class="col-md-12 col-xs-12" >
															<div class="x_panel">
																<div class="row">
																	<div class="col-md-6 col-md-offset-3 col-xs-12" >
																		<div class="x_panel">
																			<div class="row">
																				<div class="col-md-10 col-sm-10 col-xs-9">
																					<h4 class="panel-title">
																						<strong>Nombre</strong>
																					</h4>
																				</div>
																				<div class="col-md-2 col-sm-2 col-xs-3">
																					<h4 class="panel-title text-center">
																						<strong>Acción</strong>
																					</h4>
																				</div>
																			</div>
																		</div>
																		<div class="">
																			<ul class="to_do">
																				
																			</ul>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
												</div>
											</fieldset>
											<!-- end Table themes coruse-->
										</div>
									</div>
								</div>
								<?php echo Form::close(); ?>

							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_guests" aria-labelledby="guests-tab">
							<div id="guest-event-grid">
								
							</div>
						</div>
						<?php if( Auth::user()->ability('super-admin,admin', 'view,create,remove', ['module'  => '/contenidocanal']) ): ?>
						<div role="tabpanel" class="tab-pane fade" id="tab_channels" aria-labelledby="channels-tab">
							<div id="section-channel-content">
								
							</div>
							</div>
						<?php endif; ?>
						<div role="seo" class="tab-pane fade" id="tab_seo" aria-labelledby="seo-tab">
							<div class="well">
								<div class="row">
									<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
										<label>Título</label>
										<input type="text" class="form-control" value="<?php echo e((isset($event)) ? $event->nombre_evento : ''); ?>" readonly>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
										<label>Contenido</label>
										<textarea class="form-control" data-parsley-maxlength="200" value="<?php echo e((isset($event)) ? $event->resumen_evento : ''); ?>" readonly><?php echo e((isset($event)) ? strip_tags($event->resumen_evento) : ''); ?></textarea>
									</div>
								</div>
								<ul id="seo_social" class="nav nav-tabs bar_tabs" data="tabs" role="tablist">
									<li role="general" class="active"><a href="#tab_general" id="general-tab" role="tab" data-toggle="tab" aria-expanded="true">General</a>
									</li>
									<li role="facebook"><a href="#tab_facebook" id="facebook-tab" role="tab" data-toggle="tab" aria-expanded="true">Facebook</a>
									</li>
									<li role="twitter"><a href="#tab_twitter" id="twitter-tab" role="tab" data-toggle="tab" aria-expanded="true">Twitter</a>
									</li>
								</ul>
								<div id="seo_social_content" class="tab-content">
									<div role="general" class="tab-pane fade active in" id="tab_general" aria-labelledby="general-tab">
										<div class="x_panel">
											<?php echo Form::open(array('route' => null, 'id' => 'form-event-seo-general', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')); ?>

												<div class="row">
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<label>Slug</label>
														<input type="text" name="url_evento" id="url_evento" class="form-control" value="<?php echo e((isset($event)) ? $event->url_evento : ''); ?>" required>
													</div>
													<div class="col-md-1 col-sm-12 col-xs-12 tp_align-btn">
														<button type="button" class="btn btn-default" data-toggle="tooltip" data-placement="right" title="" data-original-title="Recuerda que al modificar esta propiedad de contenido puedes perder los enlaces que hayas publicado antes del cambio."><i class="fa fa-exclamation"></i></button>
													</div>
												</div>
												<div class="row">
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<label>Url canonical</label>
														<input type="text" name="url_canonica" id="url_canonica" class="form-control" value="<?php echo e((isset($event)) ? $event->url_canonica : ''); ?>">
													</div>
												</div>
												<div class="row">
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<label>Input Tags</label>
														<input name="tags_evento" id="tags_evento" value="<?php echo e((isset($event)) ? $event->tags : ''); ?>" class="form-control ui-autocomplete-input"/>
													</div>
												</div>
												<div class="row">
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<div class="checkbox-inline">
															<label class="checkbox-inline">
																<input type="checkbox" name="enlaces_motores_busqueda" <?php echo e(isset($event) ? $event->enlaces_motores_busqueda ? 'checked' : '' : ''); ?> class="flat"> <strong>Enlaces motores de busqueda</strong>
															</label>
														</div>
													</div>
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<div class="checkbox-inline">
															<label class="checkbox-inline">
																<input type="checkbox" name="indexar_motores" class="flat" <?php echo e(isset($event) ? $event->indexar_motores ? 'checked' : '' : ''); ?>> <strong>Indexar motores</strong>
															</label>
														</div>
													</div>
												</div>
												<br>
											  	<div class="row">
												  	<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
													  	<button type="submit" class="btn btn-success btn-block"><?php echo e((isset($event)) ? 'Editar' : 'Guardar'); ?></button>
												  	</div>
											  	</div>
											<?php echo Form::close(); ?>

										</div>
									</div>
									<?php if(isset($event)): ?>
										<div role="facebook" class="tab-pane fade" id="tab_facebook" aria-labelledby="facebook-tab">
											
										</div>
										<div role="twitter" class="tab-pane fade" id="tab_twitter" aria-labelledby="twitter-tab">
											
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

	
	<script type="text/template" id="participants-event-grid-tpl">
		<div id="participant-list-event">
		  	<div class="well">
	            <?php echo Form::open(array('route' => null,'id' => 'form-filter-event', 'class' =>'')); ?>

					<div class="row">
		                <div class="col-md-4 col-md-offset-2 col-sm-12 col-xs-12 form-group">
				        	<label>Email</label>
				            <input type="text" id="correo_electronico" name="correo_electronico" class="form-control">
				        </div>
					    <div class="col-md-4 col-sm-12 col-xs-12 form-group">
					        <label>Número de documento</label>
                            <input type="text" name="identificacion_usuario" id="identificacion_usuario" class="form-control">
                     	</div>
                    </div>

                    <div class="text-center">
                  		<button type="button" class="btn btn-primary btn-search">Buscar</button>
						<button type="button" class="btn btn-default btn-clear">Limpiar</button>
		            </div>
			    <?php echo Form::close(); ?>

		   	</div>
			<br/>
            <!-- start user participants -->
            <div class="table-responsive">
				<table id="participants-event-search-table" class="table table-striped table-bordered" data-page-length="15">
					<thead>
						<tr>
							<th>Nombre</th>
							<th>Correo electrónico</th>
							<th>Número de documento</th>
							<th>Número de celular</th>
						</tr>
					</thead>
					<tbody>
						<!-- Render view  -->
					</tbody>
				</table>
			</div>
      	</div>
	</script>

	
	<script type="text/template" id="assist-control-event-grid-tpl">
		<div id="participant-list-event">
		  	<div class="well">
	            <?php echo Form::open(array('route' => null,'id' => 'form-filter-event', 'class' =>'')); ?>

					<div class="row">
		                <div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12 form-group">
				        	<label>Sesiones</label>
				            <select name="numero_sesion" id="numero_sesion" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull( Route.route('evento.sesion.index') ) %>" data-placeholder="Selecciona una sesión" placeholder="Selecciona una sesión" data-param="<%- codigo_evento %>" style="width: 100%">
							</select>
				        </div>
                    </div>
			    <?php echo Form::close(); ?>

		   	</div>
			<br/>
            <!-- start user assist control -->
            <div class="table-responsive">
				<table id="assist-control-event-search-table" class="table table-striped table-bordered" data-page-length="15">
					<thead>
						<tr>
							<th>Nombre</th>
							<th>Correo electrónico</th>
							<th>Número de documento</th>
							<th>Número de celular</th>
							<th>Asistió</th>
						</tr>
					</thead>
					<tbody>
						<!-- Render view  -->
					</tbody>
				</table>
			</div>
      	</div>
	</script>

	
	<script type="text/template" id="guest-event-grid-tpl">
		<div id="participant-list-event">
		  	<div class="well">
	            <?php echo Form::open(array('route' => null,'id' => 'form-guest-event', 'class' =>'')); ?>

					<div class="row">
		                <div class="col-md-4 col-sm-4 col-xs-12">
				        	<label>Programas</label>
				            <select name="codigo_convocatoria" id="codigo_convocatoria" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull( Route.route('convocatoria.index') ) %>" data-placeholder="Selecciona un programa" placeholder="Selecciona un programa" data-param="list" style="width: 100%">
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Fecha de nacimiento</label>
							<input type="text" name="fecha_nacimiento_usuario" id="fecha_nacimiento_usuario" class="form-control dateDefault"  data-inputmask="'mask':'9999-99-99'">
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Nivel de educación</label>
							<select type="text" name="codigo_nivel_educacion" id="codigo_nivel_educacion" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $levels; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $level): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($level->codigo_nivel_educacion); ?>" ><?php echo e($level->nombre_nivel_educacion); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
					</div>
					<div class="row">
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Ocupación actual</label>
							<select type="text" name="codigo_lista_ocupacion" id="codigo_lista_ocupacion" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $employment; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_lista_ocupacion); ?>"><?php echo e($value->nombre_lista_ocupacion); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Ciudad</label>
							<select name="codigo_ciudad_usuario" id="codigo_ciudad_usuario" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('ciudades.index')); ?>" data-placeholder="Seleccione..."  placeholder="Seleccione..." style="width: 100%">
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Comuna/Corregimiento</label>
							<select type="text" name="codigo_localidad_ciudad" id="codigo_localidad_ciudad" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $locations; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $location): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($location->id); ?>"><?php echo e($location->text); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
                    </div>
					<div class="row">
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Barrio</label>
							<select name="codigo_barrio_localidad" id="codigo_barrio_localidad" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('ciudades.localidades.barrios.index')); ?>" data-placeholder="Selecciona un barrio" placeholder="Selecciona un barrio" data-param="list" style="width: 100%">
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Estrato</label>
							<select type="text" name="codigo_estrato" id="codigo_estrato" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $stratum; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_estrato); ?>"><?php echo e($value->nombre_estrato); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Tipo de vivienda</label>
							<select type="text" name="codigo_tipo_vivienda" id="codigo_tipo_vivienda" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $housingType; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_tipo_vivienda); ?>"><?php echo e($value->nombre_tipo_vivienda); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
                    </div>
					<div class="row">
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Cabeza de familia</label>
							<select type="text" name="jefe_hogar" id="jefe_hogar" class="form-control">
								<option value="">Seleccione...</option>
								<option value="true">Sí</option>
								<option value="false">No</option>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Sector donde trabaja</label>
							<select type="text" name="codigo_sector_trabajo" id="codigo_sector_trabajo" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $workSector; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_sector_trabajo); ?>"><?php echo e($value->nombre_sector_trabajo); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Tiene empresa o unidad productiva</label>
							<select type="text" name="enterprise" id="enterprise" class="form-control">
								<option value="">Seleccione...</option>
								<option value="true">Sí</option>
								<option value="false">No</option>
							</select>
						</div>
                    </div>
					<div class="row">
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Autodenominación</label>
							<select type="text" name="codigo_autodenominacion" id="codigo_autodenominacion" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $selfDomination; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_autodenominacion); ?>"><?php echo e($value->nombre_autodenominacion); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Grupo poblacional</label>
							<select type="text" name="codigo_grupo_poblacional" id="codigo_grupo_poblacional" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $populationGroup; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_grupo_poblacional); ?>"><?php echo e($value->nombre_grupo_poblacional); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Grupo comunitario</label>
							<select type="text" name="codigo_grupo_comunitario" id="codigo_grupo_comunitario" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $communityGroup; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_grupo_comunitario); ?>"><?php echo e($value->nombre_grupo_comunitario); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
                    </div>
					<div class="row">
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Grupo social</label>
							<select type="text" name="codigo_grupo_social" id="codigo_grupo_social" class="form-control">
								<option value="">Seleccione...</option>
								<?php $__currentLoopData = $socialGroup; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<option value="<?php echo e($value->codigo_grupo_social); ?>"><?php echo e($value->nombre_grupo_social); ?></option>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</select>
						</div>
						<div class="col-md-4 col-sm-4 col-xs-12">
							<label>Discapacidad</label>
							<select type="text" name="disability" id="disability" class="form-control">
								<option value="">Seleccione...</option>
								<option value="true">Sí</option>
								<option value="false">No</option>
							</select>
						</div>
					</div>
					<br>
					<div class="row">
						<div class="col-xs-12">
							<div class="text-center">
								<button type="button" class="btn btn-primary btn-search-user-invitation">Buscar</button>
								<button type="button" class="btn btn-default btn-clear-user-invitation">Limpiar</button>
								<button type="submit" class="btn btn-success btn-send-user-invitation-all" data-event="<?php echo e(isset($event) && !empty($event) ? $event->codigo_evento : ''); ?>">Invitar</button>							</div>
						</div>
					</div>
			    <?php echo Form::close(); ?>

		   	</div>
			<br/>
            <!-- start user assist control -->
            <div class="table-responsive">
				<table id="guest-event-search-table" class="table table-striped table-bordered" data-page-length="15">
					<thead>
						<tr>
							<th>Nombre</th>
							<th>Correo electrónico</th>
							<th>Número de documento</th>
							<th>Número de celular</th>
							<th>Acción</th>
						</tr>
					</thead>
					<tbody>
						<!-- Render view  -->
					</tbody>
				</table>
			</div>
      	</div>
	</script>

	
	<script type="text/template" id="item-organizers-tpl">
		<% typeof(codigo_organizador_evento) !== "undefined" || (codigo_organizador_evento = this.model.cid);  %>
		<div class="row">
			<div class="col-md-10 col-sm-10 col-xs-9">
				<h4><%- nombre_patrocinador %></h4>
			</div>
			<div class="col-md-2 col-sm-2 col-xs-3">
				<div class="text-center">
					<div class="btn-group tp_btn-group">
						<button type="button" class="btn btn-default btn-xs dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
							<i class="fa fa-ellipsis-h"></i>
						</button>
						<ul class="dropdown-menu dropdown-menu-right" role="menu">
							<li>
								<a href="" title="Eliminar organizador" class="remove-theme"><i class="fa fa-trash"></i> Eliminar
								</a>
							</li>	
						</ul>
					</div>
				</div>
			</div>
		</div>
	</script>
	
	
	<script type="text/template" id="item-benefits-tpl">
		<% typeof(codigo_beneficio_evento) !== "undefined" || (codigo_beneficio_evento = this.model.cid);  %>
		<div class="row">
			<div class="col-md-10 col-sm-10 col-xs-9">
				<h4><%- nombre_beneficio_evento %></h4>
			</div>
			<div class="col-md-2 col-sm-2 col-xs-3">
				<div class="text-center">
					<div class="btn-group tp_btn-group">
						<button type="button" class="btn btn-default btn-xs dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
							<i class="fa fa-ellipsis-h"></i>
						</button>
						<ul class="dropdown-menu dropdown-menu-right" role="menu">
							
							<li>
								No hay acciones
							</li>	
						</ul>
					</div>
				</div>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="form-modal-tpl">
		<div class="row">
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Nombre <span class="required">*</span></label>
				<input type="text" name="nombre_patrocinador" id="nombre_patrocinador" class="form-control" required>
			</div>
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Imagen <span class="required">*</span></label>
				<input type="text" name="imagen_patrocinador" id="imagen_patrocinador" class="form-control" required>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="item-sessions-tpl">
		<div class="dd-handle dd3-handle">
			<i class="fa fa-reorder"></i>
		</div>
		<div class="dd3-content">
			<div class="col-md-4 col-sm-4 col-xs-4">
				<div class="collapsed-item-content ellipsis">
					<%- numero_sesion %> Sesión
				</div>
			</div>
			<div class="col-md-8 col-sm-8 col-xs-4">
				<div class="text-right">
					<div class="btn-group tp_btn-group">
						<button type="button" class="btn btn-default btn-xs dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
							<i class="fa fa-ellipsis-h"></i>
						</button>
						<ul class="dropdown-menu dropdown-menu-right" role="menu">
							<%  if(codigo_estado == window._tp.getState['inactive']) { %>
								<li><a href="#" class="btn-active success" data-action="activar" data-id="<%- codigo_sesion_evento %>" data-name="<%- numero_sesion %> Sesión" data-state="<%- codigo_estado %>"><i class="fa fa-power-off"></i> Activar</a>
								</li>
							<% }
			
							if(codigo_estado == window._tp.getState['active']) { %>
								<li><a href="#" class="btn-inactive danger" data-action="inactivar" data-id="<%- codigo_sesion_evento %>" data-name="<%- numero_sesion %> Sesión" data-state="<%- codigo_estado %>"><i class="fa fa-power-off"></i> Inactivar</a>
								</li>
							<% } %>
							<li>
								<a href="" title="Editar sesión" class="edit-session"><i class="fa fa-pencil"></i> Editar
								</a>
							</li>	
						</ul>
					</div>
				</div>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="form-modal-session-event-tpl">
		<div class="row">
			<div class="col-xs-12">
				<div class="form-group">
					<div class="row">
						<div class="col-md-12 col-xs-12" >
							<div class="x_panel">
								<form id="form-modal-all">
									<div class="row">
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label for="fecha_inicio_sesion">Fecha inicio <span class="required">*</span></label>
											<input type="text" name="fecha_inicio_sesion" id="fecha_inicio_sesion" class="form-control datepicker" data-inputmask="'mask':'9999-99-99'" value="<%- fecha_inicio_sesion %>" required>
										</div>
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label>Hora inicio <span class="required">*</span></label>
											<div class="form-group">
												<div class='input-group date datetimepicker'>
													<input type='text' class="form-control" name="hora_inicio_sesion" id="hora_inicio_sesion" value="<%- hora_inicio_sesion %>" required/>
													<span class="input-group-addon">
														<i class="glyphicon glyphicon-time"></i>
													</span>
												</div>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label for="fecha_fin_sesion">Fecha fin <span class="required">*</span></label>
											<input type="text" name="fecha_fin_sesion" id="fecha_fin_sesion" class="form-control datepicker" data-inputmask="'mask':'9999-99-99'" value="<%- fecha_fin_sesion %>" required>
										</div>
										<div class="col-md-6 col-sm-6 col-xs-12">
											<label>Hora fin <span class="required">*</span></label>
											<div class="form-group">
												<div class='input-group date datetimepicker'>
													<input type='text' class="form-control" name="hora_fin_sesion" id="hora_fin_sesion" value="<%- hora_fin_sesion %>" required/>
													<span class="input-group-addon">
														<i class="glyphicon glyphicon-time"></i>
													</span>
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="confirm-session-event-tpl">
		<p>¿Estás seguro de <strong><%- action %></strong> la <strong><%- event_name %></strong>?</p>
	</script>
	
	
	<script type="text/template" id="confirm-invitation-event-tpl">
		<p>¿Estás seguro de <strong><%- action %></strong> a <strong><%- user_name %></strong>?</p>
	</script>
	
	
	<script type="text/template" id="create-benefit-event-tpl">
		<div class="row">
			<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
				<label>Nombre <span class="required">*</span></label>
				<input type="text" name="nombre_beneficio_evento" id="nombre_beneficio_evento" class="form-control" required>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="confirm-assist-control-tpl">
		<div class="well">
			<span><strong>Beneficios:</strong></span>
			<div class="x_panel">
				<div>
					<ul id="benefits-assist-control-event">
						
					</ul>
				</div>	
			</div>				
		</div>
	</script>
	
	
	<script type="text/template" id="benefits-assist-control-event-tpl">
		<div class="row">
			<div class="col-md-12 col-sm-12 col-xs-12 form-group">
				<input type="checkbox" id="assist_control_benefit" name="assist_control_benefit" class="filters-categories" value="<%- codigo_lista_ben_even %>" <%- benefit ? 'checked' : ''%>>
				<label class="check-right"><%- nombre_beneficio_evento %></label>
			</div>
		</div>
	</script>

	
	<script type="text/template" id="confirm-remove-organizer-tpl">
		<p>¿Estás seguro de eliminar el organizador?</p>
	</script>
	
	
	<script type="text/template" id="confirm-remove-benefit-tpl">
		<p>¿Estás seguro de eliminar el beneficio?</p>
	</script>
	
	
	<script type="text/template" id="confirm-remove-assist-tpl">
		<p>¿Estás seguro de quitar la asistencia al usuario <strong><%- nombre_usuario %></strong>?, ¡recuerda que al confirmar se eliminará los beneficios que tenga asignados!</p>
	</script>

	
	<script type="text/template" id="confirm-send-users-invitation-all-tpl">
		<p>¿Estás seguro de enviar la invitación?</p>
	</script>

	
	<script type="text/template" id="buttons-action-tpl">
		<div class="btn-group tp_btn-group">
			<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
				<i class="fa fa-ellipsis-v"></i>
			</button>
			<ul class="dropdown-menu dropdown-menu-right" role="menu">
				<%  if(full.assist_to_event) { %>
					<li>
						<a href="#" title="Desmarcar invitación" class="btn btn-default btn-xs invitation" data-turn="false" data-register="<%- full.codigo_usuario %>" data-name="<%- full.nombre_usuario %>" data-remove="<%- full.codigo_usuario_evento %>" data-action="quitar la invitación"> 
							<i class="fa fa-close"></i> Desmarcar invitación
						</a>
					</li>
				<% }else{ %>
					<li>
						<a> No hay acciones
						</a>
					</li>
				<% } %>
			</ul>
		</div>
	</script>
<?php $__env->stopSection(); ?>
<?php echo $__env->make('event.event', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>