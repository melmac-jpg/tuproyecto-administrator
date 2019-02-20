<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		<?php echo e($_content); ?>

	</p>
	
	<?php echo e($_url); ?>

<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>