<?php $__env->startSection('content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="text-center text-center">
				<h1>¡Acceso no autorizado!</h1>
				<p>No has sido autorizado a ingresar a este módulo. Puedes revisar los permisos con el <strong>administrador</strong>.</p>
			</div>
		</div>
	</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>