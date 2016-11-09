@extends('layout.layout')

@section('content')
	<section id="articles-wrapper">
		<section id="articles-content" class="articles-content">
			{{-- article dinamic content  --}}
			@yield('article.content')
		</section>
	</section>
@stop
