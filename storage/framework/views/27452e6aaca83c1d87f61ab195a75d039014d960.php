<?php $__env->startSection('content'); ?>
	<section id="categories-wrapper">
		<section id="category-content" class="category-content clearfix">
			
			<?php echo $__env->yieldContent('category.content'); ?>
		</section>

		<script type="text/template" id="confirm-category-tpl">
			<p>¿Está seguro que desea realizar esta acción en esta categoría?</p>
		</script>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>