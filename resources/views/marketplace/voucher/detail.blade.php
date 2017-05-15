{{-- views/marketplace/voucher/detail.blade.php --}}
@extends('marketplace.voucher.voucher')

@section('voucher.detail.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Vochers <small></small></h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
						<a href="{{ route('marketplace.vouchers.index') }}"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">

				<section id="marketplace-voucher-info" class="panel">
					<div class="well">
						<h3 class="green">{{ $detalleVoucher->nombre_usuario }}</h3>
						<dl class="">
							<dt>Emprendimiento</dt>
							<dd>
								<p>{{ $detalleVoucher->nombre_emprendimiento }}</p>
							</dd>
							<dt>Fecha registro</dt>
							<dd>
								<p>{{ $detalleVoucher->valor_detalle_voucher }}</p>
							</dd>
						</dl>
					</div>
					<div id="wrapper-voucher-detail" class="table-responsive">
						<table id="data-marketplace-voucher-detail" class="table table-striped jambo_table bulk_action">
							<thead>
								<tr>
									<th colspan="4" class="text-center">Compras realizadas</th>
								</tr>
								<tr>
									<th>Codigo compra</th>
									<th>Nombre producto</th>
									<th>Estado compra</th>
								</tr>
							</thead>
							<tbody>
								{{-- Render template voucher member - id:marketplace-voucher-purchase-tpl --}}
							</tbody>
						</table>
						@include('public.noresults', ['message' => 'No hay compras'])
					</div>
				</section>
			</div>
		</div>
	</div>

	{{-- template marketplace voucher purchase --}}
	<script type="text/template" id="marketplace-voucher-purchase-tpl">
		<td><%- codigo_compra %></td>
		<td><%- nombre_producto %></td>
		<td><%- state_purchase %></td>
	</script>
@stop
