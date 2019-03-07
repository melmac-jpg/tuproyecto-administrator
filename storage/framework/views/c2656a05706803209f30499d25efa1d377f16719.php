<?php $__env->startSection('content'); ?>
	<p style="text-align:center">
		Los entregables de la prestación del servicio <?php echo e($_project); ?> prestados al empresario <?php echo e($_purchaser); ?> han sido aprobados, ya puedes radicar la factura correspondiente.
	</p>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>