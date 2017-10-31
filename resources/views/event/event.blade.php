@extends('layout.layout')

@section('content')
	<section id="events-wrapper">
		<section id="events-content" class="events-content">
			{{-- event dinamic content  --}}
			@yield('event.content')
		</section>

		<script type="text/template" id="confirm-event-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en este evento?</p>
		</script>
	</section>
@stop
