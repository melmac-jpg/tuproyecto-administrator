<div class="no-results-filter hidesoft">
	<?php if( isset($message) ): ?>
		<p class="text-center"><em><?php echo $message; ?></em></p>
	<?php else: ?>
		<p class="text-center"><em><?php echo e(Lang::get('app.noresults')); ?></em></p>
	<?php endif; ?>
</div>
