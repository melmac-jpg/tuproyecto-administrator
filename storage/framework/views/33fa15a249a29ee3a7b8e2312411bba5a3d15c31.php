<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		Tú proceso de vinculación ha sido exitoso, ya puedes hacer uso de tú llave de acceso para adquirir servicios especilaizados. Recuerda que para visualizar los servicios debes iniciar sesión.
	</p>

	<?php echo $__env->make('emails.calltoaction', ['label' => 'Visita el marketplace', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>