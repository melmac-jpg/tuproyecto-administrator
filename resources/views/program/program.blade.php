@extends('layout.layout')

@section('content')
	<section id="programs-wrapper">
		<div class="row">
	        <div class="page-title">
	          <div class="title_left">
	            <h3>Convocatoria <small> Lista </small></h3>
	          </div>
	        </div>
	    </div>
		<section id="programs-content" class="programs-content">
			{{-- program dinamic content  --}}
			@yield('program.content')
		</section>
	</section>
@stop
