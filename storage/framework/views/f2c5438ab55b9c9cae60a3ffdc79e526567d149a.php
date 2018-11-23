<?php $__env->startSection('content'); ?>
	<section id="courses-wrapper">
		<section id="course-content" class="course-content clearfix">
			
			<?php echo $__env->yieldContent('course.content'); ?>
		</section>

		<script type="text/template" id="confirm-course-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en este curso?</p>
		</script>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>