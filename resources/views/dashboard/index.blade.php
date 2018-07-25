{{-- views/dashboard/index.blade.php --}}
@extends('dashboard.dashboard')

@section('dashboard.content')
	<div class="row tp_row-content">
		<div id="dashboard-list" style="width: 100%">
			{{-- Render template id="dashboard-list-tpl" --}}
		</div>
	</div>

	<script type="text/template" id="dashboard-list-tpl">
		<div class="col-md-4 col-sm-4 col-xs-12">
			<div class="x_panel">
				<div class="x_title">
					<h2 class="text-capitalize"><%- title %></h2>
					<div class="clearfix"></div>
				</div>
				<div class="x_content">
					<div id="echart_<%- elementId %>" style="height:350px;"></div>
				</div>
			</div>
		</div>
	</script>
@stop
