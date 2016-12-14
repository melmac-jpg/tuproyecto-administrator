@extends('reports.layout', ['title' => isset($title) ? $title: ''])

@section('content')

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<td class="subtitle text-center"> {{ $data->nombre_usuario }}</td>
			</tr>
		</thead>
	</table>
	<br/>

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="text-center">Totalidad componentes evaluados</th>
			</tr>
			<tr>
				<th class="left" colspan="4"><h4> {{ round($data->promedio_total) }}%</h4></th>
				<th class="center">TOTAL</th>
				@foreach($data->experts as $expert)
					<th class="center"> {{ $expert->nombre_usuario }}</th>
				@endforeach
			</tr>
	   	</thead>
	   	<tbody>
			@foreach($data->grupos as $group)
				<tr>
					<th class="left" colspan="4">{{ $group->nombre_grupo_item_eval}}</th>
					<th class="center">{{ $group->promedio_total_grupo}}</th>
					@foreach($group->totales as $total)
						<th class="center">{{ $total->valor_experto }}</th>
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

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="2" class="text-center">Recomendaciones sugeridas por los evaluadores</th>
			</tr>
			<tr>
				<th>Evaluador</th>
				<th>Comentario</th>
			</tr>
		</thead>
		<tbody>
			@foreach($recommendation as $comment)
				<tr>
					<td colspan="2">{{ $comment->nombre_usuario }}</td>
					<td>{{ $comment->comentario_resultado_evaluacion }}</td>	
				</tr>
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="2" class="text-center">Comentarios</th>
			</tr>
			<tr>
				<th>Evaluador</th>
				<th>Comentario</th>
			</tr>
		</thead>
		<tbody>
			@foreach($data->grupos as $group)
				<tr>
					<td>{{ $group->nombre_grupo_item_eval }}</td>
					<td>{{ $group->texto_comentario_documentador }}</td>	
				</tr>
			@endforeach
		</tbody>
	</table>
	<br/>

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th><h3 class="subtitle text-center">Tipo llave de acceso</h3></th>
				<br>
				<th><h3 class="subtitle text-center">{{ $data->llaves_acceso}}</h3></th>
			</tr>
		</thead>
	</table>
	<br/>

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th><h3 class="text-center">Categorias de servicios especializados</h3></th>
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