@extends('layout.layout')

@section('content')

  <section id="report-monitoreo-12-wrapper">
    <div class="row">
      <div class="col-md-12 col-sm-12 col-xs-12">
        <div class="x_panel">
          <div class="x_title">
            <h2>Reporte general eventos</h2>
            <div class="clearfix"></div>
          </div>
          <div class="x_content">
            @if (session('message'))
              <div class="alert alert-info">
                {{ session('message') }}
              </div>
            @endif
            <div class="well">
              {!! Form::open(['route' => 'reportes.eventos.store','id' => 'form-assignment-filter', 'name' => 'form-assignment-filter','class' =>'']) !!}
              <div class="row">
                <div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12  text-center">
                  <p>fecha inicial</p>
                  <input type="date"  class="x_panel" name="fehca_ini" id="fecha_ini"></input>
                  <br>
                  <p>fecha final</p>
                  <input  type="date"  class="x_panel" name="fecha_fin" id="fecha_fin"></input>
                  <br>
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
    $(document).ready(function(){
      e.prventDefault();
      var url = "Events.php";

      $ajax({
        type:"POST",
        url:url,
        data $("#form-assignment-filter").serialize()
      });
    });
  </script>
@stop
