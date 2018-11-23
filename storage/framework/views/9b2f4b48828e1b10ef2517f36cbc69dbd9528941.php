<?php $__env->startSection('content'); ?>
	<section id="advisories-wrapper">
		<section id="advisory-content" class="advisory-content clearfix">
			
			<?php echo $__env->yieldContent('advisory.content'); ?>
		</section>

		<script type="text/template" id="confirm-advisory-tpl">
			<p>¿Está seguro que desea <strong><%- action %></strong> al mentor <strong><%- advisory %></strong>?</p>
		</script>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>