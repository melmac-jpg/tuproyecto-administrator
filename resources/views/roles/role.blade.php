@extends('layout.layout')

@section('content')
    <section id="role-wrapper">
        <section id="role-content" class="role-content">
            {{-- roles dinamic content  --}}
            @yield('roles.content')
        </section>
		<script type="text/template" id="confirm-role-tpl">
			<p>¿Estas seguro que deseas realizar esta acción en este rol?</p>
		</script>
    </section>
@stop
