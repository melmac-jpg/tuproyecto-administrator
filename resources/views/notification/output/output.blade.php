@extends('layout.layout')

@section('content')
	<section id="output-wrapper">
		<section id="output-content" class="outputs-content">
			{{-- output dinamic content  --}}
			@yield('output.content')
		</section>

		<script type="text/template" id="confirm-output-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en esta notificación?</p>
		</script>
	</section>
@stop
