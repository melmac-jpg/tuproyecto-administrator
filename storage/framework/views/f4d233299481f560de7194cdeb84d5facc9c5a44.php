<?php $__currentLoopData = $preguntas; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $key => $question): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
	<?php if(!in_array($question->tipo_campo_pregunta, [App\Models\Core\TipoCampoPregunta::getTypeQuestion('password'), App\Models\Core\TipoCampoPregunta::getTypeQuestion('terms_conditions')])): ?>
		<div <?php if(!$question->numero_pregunta_encuesta): ?> class="content-info" <?php endif; ?>><?php echo e($question->numero_pregunta_encuesta ? $question->numero_pregunta_encuesta.'.' : ''); ?> <?php echo $question->texto_pregunta_encuesta; ?>

			<?php if($question->tipo_pregunta_encuesta == App\Models\Core\PreguntaEncuesta::getType('open')): ?>
				<?php $respuesta = '' ?>
				<?php $key = "{$userSurvey->codigo_usuario_encuesta}_{$question->codigo_pregunta_encuesta}" ?>
				<?php $answer = isset($answers[$key]) ? $answers[$key] : '' ?>
				<?php if($answer instanceof App\Models\Core\RespuestaEncuesta): ?>
				    <?php $respuesta = $answer->texto_respuesta_encuesta ?>
				<?php endif; ?>

				
				<?php if($question->tipo_campo_pregunta == App\Models\Core\TipoCampoPregunta::getTypeQuestion('municipality')): ?>
				    <?php if($answer instanceof App\Models\Core\RespuestaEncuesta): ?>
				        <?php $key = "{$answer->texto_respuesta_encuesta}" ?>
				        <?php $city = isset($cities[$key]) ? $cities[$key] : '' ?>
				        <?php if($city instanceof App\Models\Core\Ciudad): ?>
				            <?php $respuesta = $city->nombre_ciudad ?>
				        <?php endif; ?>
				    <?php endif; ?>
				<?php endif; ?>

				
				<?php if($question->tipo_campo_pregunta == App\Models\Core\TipoCampoPregunta::getTypeQuestion('ciiu')): ?>
				    <?php $respuesta = ($answer instanceof App\Models\Core\RespuestaEncuesta && isset($sectors[$answer->texto_respuesta_encuesta])) ? $sectors[$answer->texto_respuesta_encuesta] : '' ?>
				<?php endif; ?>

				
				<?php if($question->tipo_campo_pregunta == App\Models\Core\TipoCampoPregunta::getTypeQuestion('level_study')): ?>
				    <?php $respuesta = ($answer instanceof App\Models\Core\RespuestaEncuesta && isset($levels[$answer->texto_respuesta_encuesta])) ? $levels[$answer->texto_respuesta_encuesta] : '' ?>
				<?php endif; ?>
				<ul><li class="justify"><?php echo e($respuesta ?: (in_array($question->tipo_campo_pregunta, [App\Models\Core\PreguntaEncuesta::getTypeField('currency'), App\Models\Core\PreguntaEncuesta::getTypeField('integer')]) ? 0 : "&nbsp;")); ?></li></ul>
		    <?php elseif($question->tipo_pregunta_encuesta == App\Models\Core\PreguntaEncuesta::getType('single')): ?>
		        <?php $respuesta = ''  ?>
		        <?php $key = "{$userSurvey->codigo_usuario_encuesta}_{$question->codigo_pregunta_encuesta}"  ?>
		        <?php $answer = isset($answers[$key]) ? $answers[$key] : ''  ?>
		        <?php $respuesta = $answer != '' ? $answer->texto_opcion_encuesta : '' ?>
		        <ul><li class="justify"><?php echo e($respuesta); ?></li></ul>
		    <?php elseif($question->tipo_pregunta_encuesta == App\Models\Core\PreguntaEncuesta::getType('multiple')): ?>
		        <?php $respuesta = '' ?>
		        <?php $key = "{$userSurvey->codigo_usuario_encuesta}_{$question->codigo_pregunta_encuesta}" ?>
		        <?php $answerop = isset($answers[$key]) ? $answers[$key] : [] ?>
				<?php if( count($answerop) > 0 ): ?>
			        <ul>
			        <?php $__currentLoopData = $answerop; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $option): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
		        		<li class="justify"><?php echo e($option->texto_opcion_encuesta); ?></li>
			        <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
					</ul>
				<?php endif; ?>
		    <?php elseif($question->tipo_pregunta_encuesta == App\Models\Core\PreguntaEncuesta::getType('upload')): ?>
				<?php $respuesta = '' ?>
				<?php $key = "{$userSurvey->codigo_usuario_encuesta}_{$question->codigo_pregunta_encuesta}" ?>
				<?php $answer = isset($answers[$key]) ? $answers[$key] : '' ?>
				<?php $respuesta = $answer != '' ? $answer->texto_respuesta_encuesta : '' ?>
		        <ul><li class="justify"><span class="link"><?php echo e($respuesta); ?></span></li></ul>
	    	<?php elseif($question->tipo_pregunta_encuesta == App\Models\Core\PreguntaEncuesta::getType('matriz')): ?>
		        <table class="rtable table-info">
		            <thead>
		                <tr>
		                    <th></th>
		                    <?php $__currentLoopData = $matriz["{$question->codigo_pregunta_encuesta}_x"]; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $choice): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
		                        <th class="center"><?php echo e($choice->texto_opcion_encuesta); ?></th>
		                    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		                </tr>
		            </thead>
		            <tbody>
		                <?php $__currentLoopData = $matriz["{$question->codigo_pregunta_encuesta}_y"]; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $choice_y): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
		                    <tr>
		                        <th><?php echo e($choice_y->texto_opcion_encuesta); ?></th>
		                        <?php $__currentLoopData = $matriz["{$question->codigo_pregunta_encuesta}_x"]; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $choice_x): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
		                            <?php $respuesta = ''  ?>
		                            <?php $key = "{$userSurvey->codigo_usuario_encuesta}_{$question->codigo_pregunta_encuesta}_x{$choice_x->codigo_opcion_encuesta}_y{$choice_y->codigo_opcion_encuesta}"  ?>
		                            <?php $answer = isset($answers[$key]) ? $answers[$key] : ''  ?>
		                            <?php if($answer instanceof App\Models\Core\RespuestaEncuesta): ?>
		                                <?php $respuesta = $answer->texto_respuesta_encuesta ?>
		                            <?php endif; ?>
		                            <td class="right"><?php echo e($respuesta); ?></td>
		                        <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		                    </tr>
		                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
		            </tbody>
		        </table>
		    <?php endif; ?>
		</div>

		
		<?php $answer = isset($answers[$key]) ? $answers[$key] : '' ?>
	    <?php if($question->tipo_pregunta_encuesta == App\Models\Core\PreguntaEncuesta::getType('multiple')): ?>
	    	<?php if( count($answerop) > 0 ): ?>
		        <?php $__currentLoopData = $answerop; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $option): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
		        	<?php if(isset($subpreguntas["{$question->codigo_pregunta_encuesta}_{$option->codigo_opcion_encuesta}"]) && is_array($subpreguntas["{$question->codigo_pregunta_encuesta}_{$option->codigo_opcion_encuesta}"])): ?>
				
						<?php echo $__env->make('reports.forms.questions', [
							'preguntas' => $subpreguntas["{$question->codigo_pregunta_encuesta}_{$option->codigo_opcion_encuesta}"],
							'subpreguntas' => $subpreguntas
						], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
					<?php endif; ?>
		        <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			<?php endif; ?>
		<?php elseif($answer instanceof App\Models\Core\RespuestaEncuesta): ?>
			<?php if(isset($subpreguntas["{$question->codigo_pregunta_encuesta}_{$answer->codigo_opcion_encuesta}"]) && is_array($subpreguntas["{$question->codigo_pregunta_encuesta}_{$answer->codigo_opcion_encuesta}"])): ?>
				
				<?php echo $__env->make('reports.forms.questions', [
					'preguntas' => $subpreguntas["{$question->codigo_pregunta_encuesta}_{$answer->codigo_opcion_encuesta}"],
					'subpreguntas' => $subpreguntas
				], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
			<?php endif; ?>
		<?php endif; ?>
	<?php endif; ?>
<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
