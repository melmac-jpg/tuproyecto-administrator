{{-- views/notification/output/index.blade.php --}}
@extends('notification.output.output')

@section('output.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Notificación <small>Lista</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div id="notification-filter-content" class="well">
					{!! Form::open(array('route' => null,'id' => 'notification-output-filter', 'class' =>'form-horizontal')) !!}
						<div class="row">
							<div class="col-md-4 col-md-offset-2 col-sm-4 col-xs-12">
								<label>Tipo</label>
								<select type="text" name="tipo_notificacion" id="tipo_notificacion" class="form-control">
									<option value="">Seleccione...</option>
								</select>
							</div>
							<div class="col-md-4 col-sm-4 col-xs-12">
								<label>Fecha</label>
								{{--  <div id="reportrange" class="pull-right" style="background: #fff; cursor: pointer; padding: 5px 10px; border: 1px solid #ccc">
									<i class="glyphicon glyphicon-calendar fa fa-calendar"></i>
									<span>September 17, 2018 - October 16, 2018</span> <b class="caret"></b>
								</div>  --}}
								{{-- <input type="text" name="fecha_notificacion" id="reservation-time" class="form-control datepicker" value="01/01/2016 - 01/25/2016"> --}}
							</div>
						</div>
						<br>
						<div class="text-center">
							<button type="button" class="btn btn-primary btn-search"> Buscar</button>
							<button type="button" class="btn btn-default btn-clear"> Limpiar</button>
							<a href="{{ route('notificacion.output.create') }}" class="btn btn-success btn-create">Crear</a>
						</div>
					{!! Form::close() !!}
				</div>
				<br/>
				<div class="table-responsive">
					<table id="notification-list-search-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title">Nombre</th>
							<th class="column-title">Descripción</th>
							<th class="column-title text-center">Acciones</th>
						</tr>
						</thead>
						<tbody >
						<!-- Render view  -->
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</div>

	{{-- buttons acction --}}
	<script type="text/template" id="buttons-action-tpl">
		<div class="btn-group tp_btn-group">
			<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
				<i class="fa fa-ellipsis-v"></i>
			</button>
			<ul class="dropdown-menu dropdown-menu-right" role="menu">
					<li><a href="#" class="btn-active success" data-action="activar" data-id="" data-inscribed="" data-name="" data-state=""><i class="fa fa-power-off"></i> Activar</a>
					</li>
					<li><a href="#" class="btn-inactive danger" data-action="inactivar" data-id="" data-inscribed="" data-name="" data-state=""><i class="fa fa-power-off"></i> Inactivar</a>
					</li>
			</ul>
		</div>
	</script>
@stop
