<?php $__env->startSection('content'); ?>
	<section id="articles-wrapper">
		<section id="articles-content" class="articles-content clearfix">
			
			<?php echo $__env->yieldContent('article.content'); ?>
		</section>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>