<?php $__env->startSection('content'); ?>
	<section id="dashboard-wrapper">
		<section id="dashboard-content" class="dashboard-home-content clearfix">
			
			<?php echo $__env->yieldContent('dashboard.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>