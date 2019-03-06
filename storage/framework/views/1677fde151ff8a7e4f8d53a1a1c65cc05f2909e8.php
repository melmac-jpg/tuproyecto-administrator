<?php $__env->startSection('content'); ?>
	<section id="publish-wrapper">
		<section id="publish-content" class="publications-content">
			
			<?php echo $__env->yieldContent('publish.content'); ?>
		</section>

		<script type="text/template" id="confirm-publish-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en esta publicación?</p>
		</script>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>