<?php $__env->startSection('content'); ?>
	<section id="marketplace-promotion-wrapper">
		<section id="marketplace-promotion-content" class="marketplace-promotion-content">
			
			<?php echo $__env->yieldContent('promotion.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>