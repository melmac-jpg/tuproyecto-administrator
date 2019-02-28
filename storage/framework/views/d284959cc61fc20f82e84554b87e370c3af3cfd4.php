<?php if(isset($groupings) && count($groupings) > 0): ?>
	<?php $__currentLoopData = $groupings; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $group): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
        <table class="rtable table-info">
        	<thead>
				<tr><th class="left"><?php echo $group->nombre_grupo_pregunta_encuesta; ?></th></tr>
				<?php if(isset($group->desc_grupo_pregunta_encuesta) && !empty($group->desc_grupo_pregunta_encuesta)): ?>
					<tr><td><?php echo $group->desc_grupo_pregunta_encuesta; ?></td></tr>
				<?php endif; ?>
			</thead>
		</table>

		<?php if(isset($questions[$group->codigo_grupo_pregunta_encuesta])): ?>
			<?php echo $__env->make('reports.forms.questions', [
				'preguntas' => $questions[$group->codigo_grupo_pregunta_encuesta],
				'subpreguntas' => $subquestions
			], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
		<?php endif; ?>
	<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
<?php endif; ?>


<?php if(isset($questions['detached'])): ?>
	<?php echo $__env->make('reports.forms.questions', ['preguntas' => $questions['detached']], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php endif; ?>