<?php $__env->startSection('content'); ?>
	<section id="marketplace-assignment-wrapper">
		<section id="marketplace-assignment-content" class="marketplace-assignment-content">
			
			<?php echo $__env->yieldContent('assignment.content'); ?>
			<?php echo $__env->yieldContent('assignment.detail.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>