<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		Has sido seleccionado como proveedor del Mercatón WEB, ingresa en el siguiente enlace para publicar tu primer producto.
	</p>

	<?php echo $__env->make('emails.calltoaction', ['label' => 'Click aquí', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>