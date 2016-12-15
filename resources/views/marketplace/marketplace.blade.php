@extends('layout.layout')

@section('content')
	<section id="marketplaces-wrapper">
		<section id="marketplaces-content" class="marketplaces-content">
			{{-- marketplace dinamic content  --}}
			@yield('marketplace.content') 
		</section>
	</section>
@stop
