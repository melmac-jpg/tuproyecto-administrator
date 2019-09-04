@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
    Hola {{ $_to_name }} :

    Hemos creado tu perfil mentor, para activarlo por acepta los Terminos y Políticas de Mentoría para convertirte en un mentor activo.
    <br>
    <a href="{{ $_inst_url . $_url_link }} " target="_blank">Leer Los Términos y Políticas de Mentoría <a/>

		@include('emails.calltoaction', ['label' => (isset($label_action) ? $label_action : 'Aceptar Términos y Políticas de Mentoría' ), 'action' => "$_inst_url$_url_action", 'color' => $_inst_color])
	</p>
@stop
