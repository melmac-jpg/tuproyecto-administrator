@extends('layout.layout')
@section('content')
{{--*/	$user_fullname = $user_info->user_fullname; /*--}}
{{--*/	$user_id = $user_survey_response->where('question_id',1223)->first()->answer; /*--}}
<div class="row">
	<div class="col-md-12 col-sm-12 col-xs-12">
	<table>
		<tr>
			<td width="25%">Nombre del empresario o emprendedor</td>
			<td width="25%">{{$user_fullname}}</td>
			<td width="25%">Identificación</td>
			<td width="25%">{{$user_id}}</td>
		</tr>
	@foreach($user_survey_response as $response)
	{{--*/	$question_id = $response->question_id; /*--}}
	{{--*/	$question_type = $response->question_type; /*--}}
	{{--*/	$question_class = $response->question_class; /*--}}
	{{--*/	$field_type = $response->field_type; /*--}}	
	{{--*/	$text_option_x = $response->text_option_x; /*--}}	
	{{--*/	$text_option_y = $response->text_option_y; /*--}}
	{{--*/	$question = $response->question; /*--}}
	{{--*/	$answer = $response->answer; /*--}}
	
	@if(is_numeric($answer))
		{{--*/	$answer = number_format($answer); /*--}}	
	@endif

	@if($question_type == App\Models\Core\SurveyQuestion::getTypeQuestion('matrix'))<!-- Matriz -->
		{{--*/	$question = $question.": ".$text_option_y." / ".$text_option_x; /*--}}
	@elseif($question_type == App\Models\Core\SurveyQuestion::getTypeQuestion('simple_closed'))<!-- Seleccion siempre -->
		{{--*/	$answer = $text_option_y; /*--}}
	@endif
		<tr>
			<td>{{$question_id}} {{$question}}</td>
			<td>{{$answer}}</td>
		</tr>
	@endforeach
	</table>
	</div>
</div>
@stop