@extends('layout.layout')

@section('content')
	<section id="programs-wrapper">
		<section id="programs-content" class="programs-content">
			{{-- program dinamic content  --}}
			@yield('program.content')
		</section>

		<script type="text/template" id="confirm-program-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en esta convocatoria?</p>
		</script>
	</section>
@stop
