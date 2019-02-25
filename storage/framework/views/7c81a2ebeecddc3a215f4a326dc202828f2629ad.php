<?php $__env->startSection('content'); ?>
	<p style="text-align:justify">
		El presente diagnostico busca determinar cuál es la ruta de formación que debe seguir cada emprendedor. Su objetivo final es identificar cuáles de las sesiones de capacitación deben ser cursadas.
	</p>

	<?php echo $__env->make('emails.calltoaction', ['label' => 'Aplicar diagnostico', 'action' => "$_inst_url$url_action", 'color' => $_inst_color], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('emails.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>