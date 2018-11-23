<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		nos alegra informarte que te hemos asignado la empresa <?php echo e($_entity); ?>, ya puedes iniciar el proceso de acompañamiento con el(a) empresario(a) <?php echo e($_requesting); ?>.

		<?php echo $__env->make('emails.calltoaction', ['label' => 'Aceptar solicitud', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	</p>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>