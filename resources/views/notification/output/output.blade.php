@extends('layout.layout')

@section('content')
	<section id="output-wrapper">
		<section id="output-content" class="outputs-content">
			{{-- output dinamic content  --}}
			@yield('output.content')
		</section>
	</section>
@stop
