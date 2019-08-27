@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')
  <p style="margin-top: 100px;">
    <h2 class="center">
      <b> CERTIFICA </b>
    </h2>
  </p>
  <br>
  <div class="size-12">
    <p style="text-align: justify">Que {{ $nombre_usuario_completo }} con c.c {{ $identificacion_usuario }}, participó en el taller {{ $nombre_evento }} de la Ruta de Emprendimiento realizado el {{ $fecha_evento }} con una intensidad de {{ $cantidad_horas }} horas. </p>
    <p style="text-align: justify">El taller se realizó con el propósito de lograr que el emprendedor identificara su perfil emprendedor, lo que será de gran utilidad durante su proceso de emprendimiento.</p>
    <br>
    <p style="text-align: justify">Se expide en Bogotá, a los ({{ date("d") }}) días del mes de {{ $nombre_mes }} de {{ date('Y') }}. </p>
    <br>
    <p style="margin-top: 100px;">
      <b>
        MARÍA ISABEL CARRASCAL ENRIQUEZ<br>
        Gerente General<br>
        Agencia de Empleo y Emprendimiento
      </b>
    </p>
    <br>
{{--    <img src="https://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/institutions/compensar/compensar-favicon.png" alt="Firma Digital"/>--}}
    <p>
      Código: CE- {{ date('dmY') }}
    </p>
  </div>
@stop
