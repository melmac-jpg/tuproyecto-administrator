<?php $__env->startSection('content'); ?>
	<section id="programs-wrapper">
		<section id="programs-content" class="programs-content">
			
			<?php echo $__env->yieldContent('program.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>