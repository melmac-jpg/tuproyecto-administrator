@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
		Tu proceso de vinculación ha sido exitoso, ya puedes hacer uso de tu llave de acceso para adquirir servicios especilaizados. Recuerda que para visualizar los servicios debes iniciar sesión.
	</p>

	@include('emails.calltoaction', ['label' => 'Visita el marketplace', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color])
@stop
