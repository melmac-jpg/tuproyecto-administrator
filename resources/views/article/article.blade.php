@extends('layout.layout')

@section('content')
	<section id="articles-wrapper">
		<section id="articles-content" class="articles-content clearfix">
			{{-- article dinamic content  --}}
			@yield('article.content')
		</section>

		{{-- confirms messages templates --}}
		<script type="text/template" id="confirm-content-confirm-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en este artículo?</p>
		</script>
	</section>
@stop
