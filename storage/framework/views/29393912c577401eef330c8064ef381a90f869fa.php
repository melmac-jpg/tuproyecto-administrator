<?php $__env->startSection('content'); ?>
	<table>
		<thead>
			<tr>
				<th>No.</th>
				<th>Entidad</th>
				<th>Nit</th>
				<th>Cédula</th>
				<th>Sector o Industria</th>
				<th>Ciudad/Departamento</th>
				<th>Puntaje Inicial</th>
				<th>Criterio 1 Producto con Diferencial</th>
				<th>Criterio 2 Proyección Comercial</th>
				<th>Criterio 3 Validación Comercial</th>
				<th>Criterio 4 Equipo de Trabajo</th>
				<th>Puntaje Final</th>
				<th>Aprobado Reto 2</th>
				<th>Fecha de registro</th>
				<th>Fecha de Notificación</th>
				<th>Evaluador</th>
			</tr>
		</thead>
		<tbody>
			<?php $__currentLoopData = $data; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $item): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
				<tr>
					<td><?php echo e($item->numero_registro_convocatoria); ?></td>
					<td><?php echo e($item->nombre_usuario); ?></td>
					<td><?php echo e($item->identificacion_usuario); ?></td>
					<td><?php echo e($item->cedula_usuario); ?></td>
					<td><?php echo e($item->nombre_categoria_proyecto); ?></td>
					<td><?php echo e(isset($cities[$item->ciudad_usuario]) ? $cities[$item->ciudad_usuario]: ''); ?></td>
					<td><?php echo e($item->puntaje_reto1); ?></td>
					<td><?php echo e($item->average_differential); ?></td>
					<td><?php echo e($item->average_commercial); ?></td>
					<td><?php echo e($item->validation_commercial); ?></td>
					<td><?php echo e($item->average_work_team); ?></td>
					<td><?php echo e($item->puntaje_total_eval_emprendi); ?></td>
					<td><?php echo e($item->aprobado_reto12); ?></td>
					<td><?php echo e($item->fecha_registro_convocatoria); ?></td>
					<td><?php echo e($item->notificacion_cambio_registro_fase); ?></td>
					<td><?php echo e($item->nombre_evaluador); ?></td>
				</tr>
			<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		</tbody>
	</table>
<?php $__env->stopSection(); ?>
<?php echo $__env->make('reports.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>