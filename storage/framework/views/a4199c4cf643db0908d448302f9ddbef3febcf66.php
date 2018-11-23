<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		Tú solicitud de registro como mentor ha sido aceptada. Bienvenido(a) a nuestra red de mentores Ingresa a tu perfil aquí

		<?php echo $__env->make('emails.calltoaction', ['label' => (isset($label_action) ? $label_action : 'Ver perfil'), 'action' => "$_inst_url$_url_action", 'color' => $_inst_color], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	</p>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>