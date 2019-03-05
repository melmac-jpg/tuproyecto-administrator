<?php $__env->startSection('content'); ?>
	<section id="forms-wrapper">
		<section id="form-content" class="form-content clearfix">
			
			<?php echo $__env->yieldContent('form.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>