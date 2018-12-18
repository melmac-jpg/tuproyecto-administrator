{{-- views/dashboard/index.blade.php --}}
@extends('dashboard.dashboard')

@section('dashboard.content')
	<div class="row tp_row-content">
		<div class="row">
			<div id="dashboard-list" style="width: 100%">
				{{-- Render template id="dashboard-list-tpl" --}}
			</div>
		</div>
	</div>

	<script type="text/template" id="dashboard-list-tpl">
		<div class="col-md-4 col-sm-4 col-xs-12">
			<div id="echart_<%- elementId %>" style="height:350px;"></div>
		</div>
	</script>
@stop
