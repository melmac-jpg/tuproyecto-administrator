@extends('layout.layout')

@section('content')

  <section id="report-monitoreo-12-wrapper">
    <div class="row">
      <div class="col-md-12 col-sm-12 col-xs-12">
        <div class="x_panel">
          <div class="x_title">
            <h2>Reporte general sesiones</h2>
            <div class="clearfix"></div>
          </div>
          <div class="x_content">
            @if (session('message'))
              <div class="alert alert-info">
                {{ session('message') }}
              </div>
            @endif
            <div class="well">
              {!! Form::open(['route' => 'reportes.sesiones.store','id' => 'form-assignment-filter','name' => 'form-assignment-filter' ,'class' =>'']) !!}
              <div class="row">
                <div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12  text-center">
                  <p>Fecha inicial</p>
                  <input type="date" name="fecha_ini_sesion" id="fecha_ini_sesion" class="x_panel">
                  <br>
                  <p>Fecha final</p>
                  <input type="date" name="fecha_fin_sesion" id="fecha_fin_sesion" class="x_panel">
                  <button type="submit" class="btn btn-block btn-success">Generar</button>
                </div>
              </div>
              {!! Form::close() !!}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <script>
    $(document).ready(function() {
      e.prventDefault();
      var url = "{{ route('reportes.sesiones.store') }}";

      $.ajax({
        type:"POST",
        url: url,
        data: $("#form-assignment-filter").serialize()
      });
    });
 </script>
@stop
