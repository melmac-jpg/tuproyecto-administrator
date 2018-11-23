<?php $__env->startSection('content'); ?>
	<table class="ntable">
		<thead>
			<tr>
				<th>Fecha y hora de postulación: <?php echo e("$data->fecha_registro_convocatoria $data->hora_registro_convocatoria"); ?></th>
			</tr>
		</thead>
	</table>

	<br />
	<table class="htable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr><th>DESCRIPCIÓN DEL EMPRENDIMIENTO</th></tr>
		</thead>
		<tbody>
			<tr>
				<td class="justify">
					<?php echo $data->biografia_usuario; ?>

				</td>
			</tr>
		</tbody>
	</table>
	<br /> <br />

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="5">Fecha de evaluación</th>
				<?php $__currentLoopData = $data->experts; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $expert): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
					<th class="size-7 right"><?php echo e("$expert->fecha_resultado_evaluacion $expert->hora_resultado_evaluacion"); ?></th>
				<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			</tr>
			<tr>
				<th colspan="8" class="text-center">TOTALIDAD COMPONENTES EVALUADOS</th>
			</tr>
			<tr>
				<td colspan="3" class="border-left bold">Puntaje total:</td>
				<td class="border-right bold center"><?php echo e(round($data->promedio_total)); ?>%</td>
				<td class="center border-right bold" rowspan="2">TOTAL</td>
				<?php $__currentLoopData = $data->experts; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $expert): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
					<td class="center border-right bold" rowspan="2"> <?php echo e(strtoupper($expert->nombre_usuario)); ?></td>
				<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			</tr>
			<tr>
				<td colspan="4" class="border-left border-right border-top size-8">Para acceder al siguiente reto el puntaje minimo es 70,0%</td>
			</tr>
	   	</thead>
	   	<tbody>
			<?php $__currentLoopData = $data->grupos; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $group): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
				<tr>
					<th class="left" colspan="4"><?php echo e($group->nombre_grupo_item_eval); ?></th>
					<th class="center"><?php echo e($group->promedio_total_grupo); ?></th>
					<?php $__currentLoopData = $group->totales; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $total): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
						<th class="right"><?php echo e($total->valor_experto); ?></th>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			    </tr>
			    <?php $__currentLoopData = $group->items; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $item): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
					<tr>
						<td class="left" colspan="5">
							<?php echo e($item->nombre_grup_opc_eval_pregunta); ?>

						</td>
						<?php if(isset($item->answers)): ?>
							<?php $__currentLoopData = $item->answers; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $answer): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
								<td class="right"><?php echo e($answer->valor_experto); ?></td>
							<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
						<?php endif; ?>
					</tr>
				<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th class="text-center">RECOMENDACIONES SUGERIDAS POR LOS EVALUADORES</th>
			</tr>
		</thead>
		<tbody>
			<?php $__currentLoopData = $recommendation; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $comment): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
				<tr>
					<th class="left"><?php echo e(strtoupper($comment->nombre_usuario)); ?> - <?php echo e($comment->nombre_especialidad); ?></th>
				</tr>
				<tr>
					<td><?php echo e($comment->comentario_resultado_evaluacion); ?></td>
				</tr>
			<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="2" class="text-center">COMENTARIOS</th>
			</tr>
		</thead>
		<tbody>
			<?php $__currentLoopData = $data->grupos; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $group): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
				<tr>
					<td><?php echo e($group->nombre_grupo_item_eval); ?></td>
					<td><?php echo e($group->texto_comentario_documentador); ?></td>
				</tr>
			<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			<tr>
				<td>General</td>
				<td><?php echo e($data->observaciones_registro_fase_usuario); ?></td>
			</tr>
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="2" class="text-center">TIPO LLAVE DE ACCESO</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th colspan="2" class="center">$<?php echo e(number_format($data->llaves_acceso, 0,'.',',')); ?></th>
			</tr>
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th class="text-center">CATEGORIAS DE SERVICIOS ESPECIALIZADOS</th>
			</tr>
		</thead>
		<tbody>
			<?php $__currentLoopData = $categories; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $category): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
				<?php if($category->cod_categoria != ''): ?>
					<tr>
						<td><?php echo e($category->nombre_categoria_producto); ?></td>
					</tr>
 				<?php endif; ?>
			<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		</tbody>
	</table>

	<?php if($data->llaves_acceso): ?>
		<br /> <br />
		<table class="rtable" border="0" cellspacing="0" cellpadding="0">
			<tbody>
				<tr>
					<td>
						Con esta llave de acceso el empresario podrá adquirir servicios especializados por parte de asesores habilitados previamente por <strong>iNNpulsa Colombia</strong>.
					</td>
				</tr>
			</tbody>
		</table>
	<?php endif; ?>

	<br>
	<table class="ntable">
		<thead>
			<tr>
				<th class="size-8 right">Fecha de impresión: <?php echo e(date('Y-m-d H:m:s')); ?></th>
			</tr>
			<tr>
				<th class="size-8 right">Usuario: <?php echo e(Auth::user()->correo_electronico); ?></th>
			</tr>
		</thead>
	</table>
<?php $__env->stopSection(); ?>
<?php echo $__env->make('reports.layout', ['type' => 'PDF', 'title' => isset($title) ? $title: ''], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>