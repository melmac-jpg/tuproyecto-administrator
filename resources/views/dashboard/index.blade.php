{{-- views/dashboard/index.blade.php --}}
@extends('dashboard.dashboard')

@section('dashboard.content')
	<div class="row tp_row-content">
		<div class="row">
			<div id="dashboard-list" style="width: 100%; margin:30px">
        <div id="filters" style="display: block; margin-bottom:10px;">
          <div id="div_start_filter"  style="display:inline-block; width:30%;">
            <label for="start_date">Fecha de inicio</label>
            <input type="date" class="form-control" name="start_filter" id="start_filter">
          </div>
          <div id="div_end_filter"  style="display:inline-block; width:30%;">
            <label for="start_date">Fecha fin</label>
            <input type="date" class="form-control" name="end_filter" id="end_filter">
          </div>


          <button id="send_filter" class="btn btn-warning" style="display:inline-block;">Filtrar</button>
          <span style="display:block;">*La información de las estadisticas es actualizada diariamente</span>
        </div>
        <div class="container container-dashboard" style="width: 90%">

				{{-- Render template id="dashboard-list-tpl" --}}
        </div>
			</div>
		</div>
	</div>

	<script type="text/template" id="dashboard-list-tpl">
		<div class="col-md-4 col-sm-4 col-xs-12">
			<div id="echart_<%- elementId %>" style="height:350px;"></div>
		</div>
	</script>
@stop
