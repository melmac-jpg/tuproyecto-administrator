<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		<span> <?php echo $comment; ?> </span>
		<br><br>
		<?php echo $__env->make('emails.calltoaction', ['label' => (isset($label_action) ? $label_action : 'Ver resultado'), 'action' => "$_inst_url$_url_action", 'color' => $_inst_color], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	</p>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>