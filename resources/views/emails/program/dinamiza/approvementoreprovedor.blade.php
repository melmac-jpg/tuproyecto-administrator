@extends('emails.layout')

@section('content')
  <p style="text-align:justify">
    Ha sido  aprobada tu solicitud para ser un mentor - Proveedor de DINAMIZA,  en las siguientes acciones podrás completar tu perfil mentor e ingresar al módulo de creación de servicios.
  </p>
  <div>
{{--    @include('emails.calltoaction', ['label' => 'Crea tus servicios', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color])--}}
    @include('emails.calltoaction', ['label' => 'Completa tu perfil mentor', 'action' => "$_inst_url$_url_action_mentor", 'color' => $_inst_color])
  </div>
@stop
