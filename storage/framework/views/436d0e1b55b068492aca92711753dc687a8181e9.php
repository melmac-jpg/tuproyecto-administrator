<?php $__env->startSection('voucher.detail.content'); ?>
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Vochers <small></small></h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
						<a href="<?php echo e(route('marketplace.vouchers.index')); ?>"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">

				<section id="marketplace-voucher-info" class="panel">
					<div class="well">
						<h3><strong><?php echo e($detalleVoucher->nombre_emprendimiento); ?></strong></h3>
						<dl class="">
							<dt>Nombre</dt>
							<dd>
								<p><?php echo e($detalleVoucher->nombre_usuario); ?></p>
							</dd>
							<dt>Valor</dt>
							<dd>
								<p>$ <?php echo e(number_format($detalleVoucher->valor_detalle_voucher,0,',','.')); ?></p>
							</dd>
							<dt>Saldo</dt>
							<dd>
								<p>$ <?php echo e(number_format($detalleVoucher->saldo_detalle_voucher,0,',','.')); ?></p>
							</dd>
						</dl>
					</div>
					<div id="wrapper-voucher-detail" class="table-responsive">
						<table id="data-marketplace-voucher-detail" class="table table-striped jambo_table bulk_action">
							<thead>
								<tr>
									<th colspan="5" class="text-center">Compras realizadas</th>
								</tr>
								<tr>
									<th>Codigo compra</th>
									<th>Producto</th>
									<th>Valor</th>
									<th>Fecha y hora</th>
									<th>Estado</th>
								</tr>
							</thead>
							<tbody>
								
							</tbody>
						</table>
						<?php echo $__env->make('public.noresults', ['message' => 'No hay compras'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
					</div>
				</section>
			</div>
		</div>
	</div>

	
	<script type="text/template" id="marketplace-voucher-purchase-tpl">
		<td><%- codigo_compra %></td>
		<td><a href="<%- window.Misc.urlFull( Route.route('marketplace.show', {marketplace: url_producto }) ) %>" title="Ver producto"><%- nombre_producto %></a></td>
		<td><%- window.copCurrencyF.to(parseFloat(valor_total_compra)) %></td>
		<td><%- fecha_compra %> <%- hora_compra %></td>
		<td><%- state_purchase %></td>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('marketplace.voucher.voucher', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>