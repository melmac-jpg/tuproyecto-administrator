@extends('reports.layout', ['title' => isset($title) ? $title: ''])

@section('content')

	<table class="global">
		<thead>
			<tr>
				<td class="title">Vendedor: {{ $data->nombre_vendedor }}</td>
				<td class="title">Comprador: {{ $data->nombre_comprador }}</td>
				<td class="title">Fecha compra: {{ $data->fecha_compra }}</td>
				<td class="title">Fecha aceptación: {{ $data->fecha_acuerdo_aceptacion_compra }}</td>
				<td class="title">Fecha aprobación: {{ $data->fecha_acuerdo_aprobacion_compra }}</td>
			</tr>
		</thead>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th class="text-center">ALCANCE DEL SERVICIO</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>
					{{ $data->alcance_acuerdo_compra }}
				</td>
			<tr>
			
		</tbody>
	</table>
	<br/>
	
	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th class="text-center">RESULTADOS A LOGRAR</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>
					{{ $data->resultados_acuerdo_compra}}
				</td>
			<tr>
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="12" class="text-center">ACTIVIDADES</th>
			</tr>
			<tr>
				<th class="left" colspan="4"><h4> Actividades a desarrollar</h4></th>
				<th class="center" colspan="2">Responsable</th>
				<th class="center"colspan="1" >Fecha inicio</th>
				<th class="center"colspan="1" >Fecha fin</th>
				<th class="center" colspan="2">No. sesiones trabajo presencial</th>
				<th class="center"colspan="2" >No. sesiones trabajo virtua</th>
			</tr>
	   	</thead>
	   	<tbody>
			@foreach($data->actividad_acuerdo as $activities)
				<tr>
					<td class="left" colspan="4">
						{{ $activities->desc_actividad_acuerdo }}
					</td>
					<td class="center" colspan="2">{{ $activities->resp_comprador_actividad == true ? 'Empresario' :  'Proveedor'}}</td>
					<td class="center" colspan="1">{{ $activities->fecha_inicial_actividad_acuerdo}}</td>
					<td class="center" colspan="1">{{ $activities->fecha_final_actividad_acuerdo}}</td>
					<td class="center" colspan="2">{{ $activities->sesiones_presencial}}</td>
					<td class="center" colspan="2">{{ $activities->sesiones_virtual}}</td>
				</tr>
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="12" class="text-center">ENTREGABLES</th>
			</tr>
			<tr>
				<th colspan="6" class="left"><h4> Entregables acordados</h4></th>
				<th colspan="6" class="right"><h4> Adjuntos</h4></th>
			</tr>
		</thead>
		<tbody>
			@foreach($data->entregable_acuerdo as $deliverable)
				<tr>
					<td colspan="6" class="left">
						{{ $deliverable->descripcion_entregable }}
					</td>
					<td  colspan="6" class="right">
						<a href="{{ $deliverable->direccion_adjunto }}">{{ $deliverable->nombre_adjunto }}</a>
					</td>
				</tr>
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="12" class="text-center">ASESORES</th>
			</tr>
			<tr>
				<th Class="left" colspan="8"><h4> Nombre</h4></th>
				<th class="center" colspan="2"><h4> Cargo</h4></th>
				<th class="center" colspan="2"><h4> Datos</h4></th>
			</tr>
		</thead>
		<tbody>
			@foreach($data->asesor_acuerdo as $user_agreement)
				<tr>
					<td lass="left" colspan="8">
						{{ $user_agreement->nombre_usuario_acuerdo }}
					</td>
					<td class="center" colspan="2">
						{{ $user_agreement->cargo_usuario_acuerdo }}
					</td>
					<td class="center" colspan="2">
						{{ $user_agreement->correo_usuario_acuerdo }}
					</td>
				</tr>
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="12" class="text-center">DETALLE COMPRA</th>
			</tr>
			<tr>
				<th Class="left" colspan="6"><h4> Servicio</h4></th>
				<th class="center" colspan="3"><h4> Valor unidad</h4></th>
				<th class="right" colspan="3"><h4> Valor empresario</h4></th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td class="left" colspan="6">
					{{ $data->nombre_producto }}
				</td>
				<td class="center" colspan="3">
					{{ $data->valor_total_compra }}
				</td>
				<td class="right" colspan="3">
					0
				</td>
			</tr>
			<tr>
				<td class="left" colspan="6"><strong>Total</strong></td>
				<td class="center" colspan="3">&nbsp;</td>
				<td class="right" colspan="3">$ {{ $data->valor_total_compra }}</td>
			</tr>
		</tbody>
	</table>
	
@stop