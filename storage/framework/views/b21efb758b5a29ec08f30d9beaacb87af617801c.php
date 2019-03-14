<?php $__env->startSection('content'); ?>
	<section id="managements-wrapper">
		<section id="managements-content" class="managements-content">
			
			<?php echo $__env->yieldContent('management.content'); ?>
		</section>
    </section>
<?php $__env->stopSection(); ?>
<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>