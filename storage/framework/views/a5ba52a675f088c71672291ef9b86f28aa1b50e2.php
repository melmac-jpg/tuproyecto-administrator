<?php $__env->startSection('content'); ?>
	<section id="channels-wrapper">
		<section id="channel-content" class="channel-content clearfix">
			
			<?php echo $__env->yieldContent('channel.content'); ?>
		</section>

		<script type="text/template" id="confirm-user-tpl">
			<p>¿Está seguro que desea eliminar este usuario?</p>
		</script>

		<script type="text/template" id="confirm-channel-tpl">
			<% if( count > 0 && codigo_estado == window._tp.getState['active'] ){ %>
				<p>El canal <strong><%- channel %></strong> contiene <strong><%- count %></strong> usuarios inscritos,  ¿realmente desea <%- action %>?</p>
			<% }else{ %>
				<p>¿Está seguro de <strong><%- action %></strong> el canal <strong><%- channel %></strong>?</p>
			<% } %>
		</script>
	</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>