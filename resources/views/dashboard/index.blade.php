{{-- views/dashboard/index.blade.php --}}
@extends('dashboard.dashboard')

@section('dashboard.content')
	<div class="row tp_row-content">
		<div class="row">
			<div id="dashboard-list" style="width: 100%; margin:30px">
        <div id="filters" style="display: block">
          <span style="display:block;">Filtrar:</span>
          <div id="div_start_filter"  style="display:inline-block; width:30%;">
            <input type="date" class="form-control" name="start_filter" id="start_filter">
          </div>
          <div id="div_end_filter"  style="display:inline-block; width:30%;">
            <input type="date" class="form-control" name="end_filter" id="end_filter">
          </div>


          <button id="send_filter" class="btn btn-warning" style="display:block; margin-top:5px;">Filtrar</button>
        </div>
        <div class="container container-dashboard">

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
