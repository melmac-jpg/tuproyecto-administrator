<?php $__env->startSection('content'); ?>

	<section id="report-monitoreo-12-wrapper">
		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Usuarios</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<?php if(session('message')): ?>
						    <div class="alert alert-info">
						        <?php echo e(session('message')); ?>

						    </div>
						<?php endif; ?>
					  	<div class="well">
                            <?php echo Form::open(['route' => 'reportes.dinamiza.usuarios.store', 'id' => 'form-users-dinamiza-reports-filter', 'class' =>'']); ?>

                                <div class="row">
                                    <div class="col-md-4 col-sm-4 col-xs-12">
                                        <label>Programas</label>
                                        <select name="codigo_convocatoria" id="codigo_convocatoria" class="form-control choice-select-autocomplete" data-ajax--url="<?php echo e(route('convocatoria.index')); ?>" data-placeholder="Selecciona un programa" placeholder="Selecciona un programa" data-param="list" style="width: 100%">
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
                                        <select type="text" name="codigo_barrio_localidad" id="codigo_barrio_localidad" class="form-control">
                                            <option value="">Seleccione...</option>
                                            <?php $__currentLoopData = $zone; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                                                <option value="<?php echo e($value->id); ?>"><?php echo e($value->text); ?></option>
                                            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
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
                                        <select type="text" name="discapacidad" id="discapacidad" class="form-control">
                                            <option value="">Seleccione...</option>
                                            <option value="true">Sí</option>
                                            <option value="false">No</option>
                                        </select>
                                    </div>
                                </div>
                                <br>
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