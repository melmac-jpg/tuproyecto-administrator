@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
		<span>{{ $commentone }}</span>
		<br><br>
		<span>{{ $commenttwo }}</span>
		<br><br>
		@include('emails.calltoaction', ['label' => 'Ver resultado', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color])
	</p>
@stop
