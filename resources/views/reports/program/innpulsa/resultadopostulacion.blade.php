@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')

	<img src="{{ $proyect->imagen_usuario }}" class="img-user">
	<h2>{{ $proyect->nombre_usuario }}</h2>
	<p class="biography-user">{{ $proyect->biografia_usuario }}</p>
	<h3><strong>Industria:</strong> {{ $proyect->nombre_categoria_proyecto }}</h3>
	<h3>{{ $proyect->nombre_ciudad }}, {{ $proyect->distrito_ciudad }} </h3>
	<h2><strong>Creador:</strong></h2>
	<span>{{ $proyect->nombre_founder }}</span><br>
	<span>{{ $proyect->ciudad_founder }}, {{ $proyect->distrito_ciudad_founder }}</span>
	<h1 class="text-center">DIAGNÓSTICO</h1>

	@if(isset($report->data_general->texto_respuesta) && !is_null($report->data_general->texto_respuesta) && $report->data_general->texto_respuesta != '' )
		<h2>Recomendación general</h2>
		<p class="biography-user">{{ strip_tags($report->data_general->texto_respuesta) }}</p>
	@endif

	<h2>Gestión administrativa</h2>
	<p class="biography-user">{{ strip_tags($report->data_admin_management->texto_respuesta) }}</p>
	<h2>Gestión humana y cultura de la innovación</h2>
	<p class="biography-user">{{ strip_tags($report->data_human_management->texto_respuesta) }}</p>
	{{-- <h2>Gestión financiera</h2>
	<p class="biography-user">{{ strip_tags($report->data_financial_management->texto_respuesta) }}</p> --}}
	<h2>Gestión comercial</h2>
	<p class="biography-user">{{ strip_tags($report->data_commercial_management->texto_respuesta) }}</p>
	<h2>Gestión de la producción</h2>
	<p class="biography-user">{{ strip_tags($report->data_production_management->texto_respuesta) }}</p>
@stop
