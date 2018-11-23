<?php $__env->startSection('content'); ?>
	
	<?php if(!is_null($proyect->imagen_usuario) && !empty($proyect->imagen_usuario)): ?>
		<img src="<?php echo e($proyect->imagen_usuario); ?>" class="img-user">
	<?php endif; ?>
	<p class="justify"><?php echo e($proyect->biografia_usuario); ?></p>
	<h3><strong>Industria:</strong> <?php echo e($proyect->nombre_categoria_proyecto); ?></h3>
	<?php if( $proyect->nombre_ciudad != '' ): ?>
		<h3><?php echo e($proyect->nombre_ciudad); ?>, <?php echo e($proyect->distrito_ciudad); ?> </h3>
	<?php endif; ?>
	<h2><strong>Creador:</strong></h2>
	<span><?php echo e($proyect->nombre_founder); ?></span><br>
	<span><?php echo e($proyect->ciudad_founder); ?>, <?php echo e($proyect->distrito_ciudad_founder); ?></span>
	<div class="page_break"></div>
	<h2 class="center">RESULTADO</h2>
	<?php echo $report->data_general->texto_carta; ?>

	<div class="page_break"></div>
	<h2 class="center">DIAGNÓSTICO</h2>

	<img src="<?php echo e($graph); ?>" style="width: 710px; height: 300px; border: none">
	<?php if(isset($report->data_general->texto_respuesta) && !is_null($report->data_general->texto_respuesta) && $report->data_general->texto_respuesta != '' ): ?>
		<h2>Recomendación general</h2>
		<p class="justify"><?php echo e(strip_tags($report->data_general->texto_respuesta)); ?></p>
	<?php endif; ?>

	<h2>Gestión administrativa</h2>
	<p class="justify"><?php echo e(strip_tags($report->data_admin_management->texto_respuesta)); ?></p>
	<h2>Gestión humana y cultura de la innovación</h2>
	<p class="justify"><?php echo e(strip_tags($report->data_human_management->texto_respuesta)); ?></p>
	<h2>Gestión financiera</h2>
	<p class="justify"><?php echo e(strip_tags($report->data_financial_management->texto_respuesta)); ?></p>
	<h2>Gestión comercial</h2>
	<p class="justify"><?php echo e(strip_tags($report->data_commercial_management->texto_respuesta)); ?></p>
	<h2>Gestión de la producción</h2>
	<p class="justify"><?php echo e(strip_tags($report->data_production_management->texto_respuesta)); ?></p>
	<br>
	<h2 class="center">OPORTUNIDADES</h2>
	<h2>Cursos recomendados</h2>
	<p class="justify">Te invitamos a desarrollar los siguientes cursos para que fortalezcas tu negocio en las áreas identificadas en la sección de Diagnóstico.</p>

	<table style="width: 100%">
		<?php $__currentLoopData = $report->data_general->oportunidades; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $value): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
			<tr>
				<td>
					<img src="<?php echo e($value->imagen); ?>" style="width: 180px; height: 130px"></img>
				</td>
				<td>
					<h3><?php echo e($value->titulo); ?></h3>
					<p class="justify"><?php echo e($value->descripcion != '' ? $value->descripcion : ''); ?></p>
				</td>
			</tr>
		<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
	</table>

	<div class="page_break"></div>
	<h2 class="center"><?php echo e($survey->nombre_encuesta); ?></h2>
	<?php echo $__env->make('reports.forms.form', compact('survey', 'groupings', 'questions', 'subquestions'), array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('reports.layout', ['title' => $title, 'type' => 'PDF'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>