<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
        Luego de revisar tú solicitud de publicación del producto <strong><?php echo e($_product); ?></strong> se ha rechazado por los siguientes motivos:
		<br><br>
		<?php echo e($_comment); ?>

	</p>
<?php $__env->stopSection(); ?>
<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>