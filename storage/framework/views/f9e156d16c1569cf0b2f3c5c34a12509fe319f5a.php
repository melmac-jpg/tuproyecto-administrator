<?php $__env->startSection('content'); ?>
	<div class="clearfix"></div>
	<section id="evaluations-wrapper">
		<section id="evaluations-content" class="evaluations-content">
			
			<?php echo $__env->yieldContent('evaluation.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>