<?php $__env->startSection('content'); ?>
	<section id="events-wrapper">
		<section id="events-content" class="events-content">
			
			<?php echo $__env->yieldContent('event.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>