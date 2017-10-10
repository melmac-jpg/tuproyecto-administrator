@extends('layout.layout')

@section('content')
	<section id="channels-wrapper">
		<section id="channel-content" class="channel-content clearfix">
			{{-- channel dinamic content  --}}
			@yield('channel.content')
		</section>

		<script type="text/template" id="confirm-channel-tpl">
			<p>¿Está seguro que desea realizar esta acción en este canal?</p>
		</script>
	</section>
@stop
