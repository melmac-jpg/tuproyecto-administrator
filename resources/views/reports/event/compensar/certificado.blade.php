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

    <p style="text-align: justify">{{ $resumen_evento }}</p>



    <p style="text-align: justify; margin-top: 15%;">Se expide en Bogotá, a los ({{ date("d") }}) días del mes de {{ $nombre_mes }} de {{ date('Y') }}. </p>

    <img src="http://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/institutions/compensar/firma_digital.png" alt="Firma Digital" style="margin-top: 15%;"/>

    <p style="margin-top: 100px;">

      <b>

        MARÍA ISABEL CARRASCAL ENRIQUEZ<br>

        Gerente<br>

        Agencia de Empleo y Emprendimiento

      </b>

    </p>

    <br>

    <p>

      Código: {{ $usuario_evento }}

    </p>

  </div>
@stop
