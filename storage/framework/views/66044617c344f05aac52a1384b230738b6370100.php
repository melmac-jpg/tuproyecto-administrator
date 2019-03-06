<?php $__env->startSection('content'); ?>
	<section id="marketplaces-wrapper">
		<section id="marketplaces-content" class="marketplaces-content">
			
			<?php echo $__env->yieldContent('marketplace.content'); ?>
		</section>

		
		<script type="text/template" id="confirm-agreement-confirm-tpl">
			<p>¿Estas seguro que deseas confirmar este acuerdo?</p>
		</script>

		
		<script type="text/template" id="send-review-agreement-confirm-tpl">
			<p>Se enviará un correo para la revisión de los ajustes realizados</p>
			<p>¿Estas seguro que deseas realizar estos cambios?</p>
		</script>

		
		<script type="text/template" id="remove-item-agreement-confirm-tpl">
			<p>¿Estas seguro que deseas remover este item?</p>
		</script>

		
		<script type="text/template" id="edit-form-select-field-tpl">

			<?php echo Form::open( array('action' => null, 'id' => 'form-edit-select-field', 'data-parsley-validate' => '') ); ?>

				<div class="col-xs-12">
					<select name="resp_actividad_acuerdo" class="edit-field-text" required>
		                <option value="resp_comprador_actividad" class="edit-field-text" <%- (resp_comprador_actividad === true && !resp_actividad_acuerdo) || resp_actividad_acuerdo == 'resp_comprador_actividad' ? 'selected' : ''%> >Empresario</option>
		                <option value="resp_proveedor_actividad" class="edit-field-text" <%- (resp_proveedor_actividad === true && !resp_actividad_acuerdo) || resp_actividad_acuerdo == 'resp_proveedor_actividad' ? 'selected' : ''%> >Proveedor</option>
		          	</select>
				</div>

			<?php echo Form::close(); ?>

		</script>

	</section>

	
	<?php echo $__env->make('public.editingtemplates', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>