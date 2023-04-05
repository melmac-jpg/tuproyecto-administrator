@if(isset($groupings) && count($groupings) > 0)
	@foreach ($groupings as $group)
		@if(isset($questions[$group->codigo_grupo_pregunta_encuesta]))
			@include('emails.diagnosis.siinovapdf.questions', [
				'preguntas' => $questions[$group->codigo_grupo_pregunta_encuesta],
				'subpreguntas' => $subquestions
			])
		@endif
	@endforeach
@endif