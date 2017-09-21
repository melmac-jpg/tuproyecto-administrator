@extends('layout.layout')

@section('content')
	<section id="forms-wrapper">
		<section id="form-content" class="form-content clearfix">
			{{-- form dinamic content  --}}
			@yield('form.content')
		</section>

		<script type="text/template" id="confirm-form-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en este formulario?</p>
		</script>
	</section>
@stop
