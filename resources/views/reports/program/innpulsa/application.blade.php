@extends('reports.layout', ['title' => $title])
{{--*/	$genero = ""; /*--}}
@if($user->genero_persona == 1)
{{--*/	$genero = "Hombre"; /*--}}
@else
{{--*/	$genero = "Mujer"; /*--}}
@endif
@section('content')
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4">Información del Empresario/Emprendedor</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td width="10%">Emprendedor</td>
				<td width="40%">{{ $user->user_name }}</td>
				<td width="10%">Identificación</td>
				<td width="40%">{{ $answers->where('question_id', 1223)->first()->answer }}</td>
			</tr>
			<tr>
				<td width="10%">Genero</td>
				<td width="40%">{{ $genero }}</td>
				<td width="20%">Fecha de nacimiento</td>
				<td width="30%">{{ $user->fecha_nacimiento_usuario }}</td>
			</tr>
			<tr>
				<td width="20%">Correo electronico</td>
				<td width="30%">{{ $user->correo_electronico }}</td>
				<td width="10%">Ciudad</td>
				<td width="40%">{{ $user->nombre_ciudad }}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4">Información de la Empresa</th>
			</tr>
		</thead>
		<tbody>		
			<tr>
				<td width="10%">Emprendimiento</td>
				<td width="20%">{{ $user->entity_name }}</td>
				<td width="40%">{{ $answers->where('question_id', 1230)->first()->question }}</td>
				<td width="30%">{{ $answers->where('question_id', 1230)->first()->answer }}</td>
			</tr>			
			<tr>
				<td width="30%">{{ $answers->where('question_id', 1234)->first()->question }}</td>
				<td width="35%">{{ $answers->where('question_id', 1234)->first()->answer }}</td>
				<td width="30%">{{ $answers->where('question_id', 1244)->first()->question }}</td>
				<td width="5%">{{ $answers->where('question_id', 1244)->first()->answer }}</td>
			</tr>
			<tr>
				<td width="40%">{{ $answers->where('question_id', 1236)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1236)->first()->answer) }}</td>
				<td width="40%">{{ $answers->where('question_id', 1240)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1240)->first()->answer) }}</td>
			</tr>
			<tr>
				<td width="40%">{{ $answers->where('question_id', 1237)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1237)->first()->answer) }}</td>
				<td width="40%">{{ $answers->where('question_id', 1241)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1241)->first()->answer) }}</td>
			</tr>
			<tr>
				<td width="40%">{{ $answers->where('question_id', 1238)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1238)->first()->answer) }}</td>
				<td width="40%">{{ $answers->where('question_id', 1242)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1242)->first()->answer) }}</td>
			</tr>
			<tr>
				<td width="40%">{{ $answers->where('question_id', 1239)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1239)->first()->answer) }}</td>
				<td width="40%">{{ $answers->where('question_id', 1243)->first()->question }}</td>
				<td width="10%">{{ number_format($answers->where('question_id', 1243)->first()->answer) }}</td>
			</tr>
			<tr>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1235)->first()->question }}</td>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1235)->first()->answer }}</td>	
			</tr>
		</tbody>
	</table>
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4">Información del Nuevo Producto (Bien o Servicio) o Modelo de negocio</th>
			</tr>
		</thead>
		<tbody>			
			<tr>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1255)->first()->question }}</td>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1255)->first()->answer }}</td>
			</tr>
			<tr>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1258)->first()->question }}</td>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1258)->first()->answer) }}</td>
			</tr>
			<tr>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1259)->first()->question }}</td>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1259)->first()->answer) }}</td>
			</tr>
			<tr>
				<td width="50%" colspan="2">{{ $answers->where('question_id', 1260)->first()->question }}</td>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1260)->first()->answer) }}</td>
			</tr>			
		</tbody>
	</table>	
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4">Resultado por Área de la Empresa</th>
			</tr>
		</thead>
		<tbody>		
			<tr>
				{{-- <img src="http://www.kalsec.com/files/misc/Med%20Sell%20Sheet%20Spider%20chart.jpg"> --}}
				<td width="25%">Nombre del empresario o emprendedor</td>
				<td width="25%">{{ $user->user_name }}</td>
				<td width="25%">Identificación</td>
				<td width="25%">{{-- $answers->where('question_id', 1223)->first()->answer --}}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4">Encuesta</th>
			</tr>
		</thead>
		<tbody>		
			@foreach($answers as $answer)


				{{--*/	$question_id = $answer->question_id; /*--}}
			 	{{--*/	$question_type = $answer->question_type; /*--}}
			 	{{--*/	$question_class = $answer->question_class; /*--}}
			 	{{--*/	$field_type = $answer->field_type; /*--}}	
			 	{{--*/	$text_option_x = $answer->text_option_x; /*--}}	
			 	{{--*/	$text_option_y = $answer->text_option_y; /*--}}
				{{--*/	$question = $answer->question; /*--}}
			 	{{--*/	$answer_question = $answer->answer; /*--}}
			 	
			 	@if(is_numeric($answer_question))
			 		{{--*/	$answer_question = number_format($answer_question); /*--}}	
			 	@endif
			 
			 	@if($question_type == App\Models\Core\PreguntaEncuesta::getTypeQuestion('matrix'))<!-- Matriz -->
			 		{{--*/	$question = $question.": ".$text_option_y." / ".$text_option_x; /*--}}
			 	@elseif($question_type == App\Models\Core\PreguntaEncuesta::getTypeQuestion('simple_closed'))<!-- Seleccion siempre -->
			 		{{--*/	$answer_question = $text_option_y; /*--}}
			 	@endif
		 		<tr>
		 			<td width="50%" colspan="2">{{$question_id}} {{$question}}</td>
		 			<td width="50%" colspan="2">{{$answer_question}}</td>
		 		</tr>


			@endforeach
		</tbody>
	</table>
@stop