{{-- views/marketplace/assignment/index.blade.php --}}
@extends('marketplace.assignment.assignment')

@section('assignment.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Asignaciones <small>(Marketplace)</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<!-- start projects -->
				<div class="table-responsive">
					<table id="assignments-marketplace-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
							<tr>
								<th>Aplicación</th>
								<th>Emprendimiento</th>
								<th>Usiario</th>
								<th>Asignación</th>
							</tr>
						</thead>
						<tbody >
							<!-- Render view  -->
						</tbody>
					</table>
				</div>
				<!-- end projects -->
			</div>
		</div>
	</div>
@stop
