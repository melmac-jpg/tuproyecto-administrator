@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')

	<img src="{{ $data->imagen_usuario }}" class="img-user">
	<h2>{{ $data->nombre_usuario }}</h2>
	<p class="biography-user">{{ $data->biografia_usuario }}</p>
	<h3><strong>Industria:</strong> {{ $data->nombre_categoria_proyecto }}</h3>
	<h3>{{ $data->nombre_ciudad }}, {{ $data->distrito_ciudad }} </h3>
	<h2><strong>Creador:</strong></h2>
	<span>{{ $data->nombre_founder }}</span><br>
	<span>{{ $data->ciudad_founder }}, {{ $data->distrito_ciudad_founder }}</span>

@stop
