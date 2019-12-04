@extends('emails.layout')

@section('content')
	<p style="text-align:justify">

    Estimado {{ $_name_user }}: 
    
    Te invitamos a participar en el evento  {{ $_name_event }} para mayor información ingrese al siguiente link.

    @include('emails.calltoaction', ['label' => (isset($label_action) ? $label_action : 'Ver detalle del evento' ), 'action' => "$_inst_url$_url_action$_url_link", 'color' => $_inst_color])
	</p>
@stop
