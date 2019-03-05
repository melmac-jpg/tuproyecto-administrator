<?php $__env->startSection('content'); ?>
	<section id="marketplace-voucher-wrapper">
		<section id="marketplace-voucher-content" class="marketplace-voucher-content">
			
			<?php echo $__env->yieldContent('voucher.content'); ?>
			<?php echo $__env->yieldContent('voucher.detail.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>