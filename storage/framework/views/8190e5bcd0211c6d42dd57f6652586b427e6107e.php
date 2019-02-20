<?php $__env->startSection('content'); ?>
	<section id="output-wrapper">
		<section id="output-content" class="outputs-content">
			
			<?php echo $__env->yieldContent('output.content'); ?>
		</section>
		
		<script type="text/template" id="confirm-user-tpl">
			<p>¿Está seguro que desea eliminar este usuario?</p>
		</script>
	</section>

<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>