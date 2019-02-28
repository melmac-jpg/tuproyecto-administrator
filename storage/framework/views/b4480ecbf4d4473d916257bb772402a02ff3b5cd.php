<?php $__env->startSection('content'); ?>
	
	<?php echo $__env->make('reports.forms.form', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('reports.layout', ['title' => $title, 'type' => 'PDF'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>