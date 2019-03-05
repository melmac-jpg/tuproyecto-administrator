<?php $__env->startSection('content'); ?>
	<section id="mentoring-wrapper">
		<section id="mentor-content" class="mentor-content clearfix">
			
			<?php echo $__env->yieldContent('mentor.content'); ?>
		</section>

		<script type="text/template" id="confirm-mentor-tpl">
			<p>¿Está seguro que desea realizar esta acción en esta mentoría?</p>
		</script>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>