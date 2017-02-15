@extends('reports.layout', ['type' => 'PDF', 'title' => isset($title) ? $title: ''])

@section('content')
	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="8" class="text-center">TOTALIDAD COMPONENTES EVALUADOS</th>
			</tr>
			<tr>
				<th class="left" colspan="4"><h4> {{ round($data->promedio_total) }}%</h4></th>
				<th class="center">TOTAL</th>
				@foreach($data->experts as $expert)
					<th class="center"> {{ strtoupper($expert->nombre_usuario) }}</th>
				@endforeach
			</tr>
	   	</thead>
	   	<tbody>
			@foreach($data->grupos as $group)
				<tr>
					<th class="left" colspan="4">{{ $group->nombre_grupo_item_eval}}</th>
					<th class="center">{{ $group->promedio_total_grupo}}</th>
					@foreach($group->totales as $total)
						<th class="right">{{ $total->valor_experto }}</th>
					@endforeach
			    </tr>
			    @foreach($group->items as $item)
					<tr>
						<td class="left" colspan="5">
							{{ $item->nombre_grup_opc_eval_pregunta }}
						</td>
						@foreach($item->answers as $answer)
							<td class="right">{{ $answer->valor_experto}}</td>
						@endforeach
					</tr>
				@endforeach
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th class="text-center">RECOMENDACIONES SUGERIDAS POR LOS EVALUADORES</th>
			</tr>
		</thead>
		<tbody>
			@foreach($recommendation as $comment)
				<tr>
					<th class="left">{{ strtoupper($comment->nombre_usuario) }}</th>
				</tr>
				<tr>
					<td>{{ $comment->comentario_resultado_evaluacion }}</td>
				</tr>
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="2" class="text-center">COMENTARIOS</th>
			</tr>
		</thead>
		<tbody>
			@foreach($data->grupos as $group)
				<tr>
					<td>{{ $group->nombre_grupo_item_eval }}</td>
					<td>{{ $group->texto_comentario_documentador }}</td>
				</tr>
			@endforeach
			<tr>
				<td>General</td>
				<td>{{ $data->observaciones_registro_fase_usuario}}</td>
			</tr>
		</tbody>
	</table>
	<br/>

	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="2" class="text-center">TIPO LLAVE DE ACCESO</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th colspan="2" class="center">{{ $data->llaves_acceso}}</th>
			</tr>
		</tbody>
	</table>
	<br/>


	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th class="text-center">CATEGORIAS DE SERVICIOS ESPECIALIZADOS</th>
			</tr>
		</thead>
		<tbody>
			@foreach($categories as $category)
				@if($category->cod_categoria != '')
					<tr>
						<td>{{ $category->nombre_categoria_producto }}</td>
					</tr>
 				@endif
			@endforeach
		</tbody>
	</table>
	<br/>

@stop