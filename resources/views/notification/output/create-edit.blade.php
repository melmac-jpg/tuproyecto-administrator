{{-- views/notification/output/create-edit.blade.php --}}
@extends('notification.output.output')

@section('output.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Notificaciones</h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div class="well">
					{!! Form::open(array('route' => null,'id' => 'form-output-notifications', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
						<div class="row">
							<div class="col-md-4 col-md-offset-2 col-sm-4 col-xs-12">
								<label>Módulo</label>
								<select type="text" name="codigo_modulo" id="codigo_modulo" class="form-control">
									<option value="">Seleccione...</option>
									@foreach ($modules as $value)
										<option value="{{ $value->codigo_modulo }}">{{ $value->nombre_modulo }}</option>
									@endforeach
								</select>
							</div>
							<div class="col-md-4 col-sm-4 col-xs-12">
								<div id="module-resource">

								</div>
							</div>
						</div>
						<div class="row">
							<div class="col-md-8 col-md-offset-2 col-sm-4 col-xs-12">
								<br>
								<div class="checkbox-inline">
									<label class="checkbox-inline">
										<input type="checkbox" name="asignacion_especialidad" class="flat"> <strong>General</strong>
									</label>
								</div>
							</div>
						</div>
						<br>
						<div class="row">
							<div class="col-md-8 col-md-offset-2 col-sm-4 col-xs-12">
								<div class="x_panel">
									<div class="">
				                      	<ul id="list-channels-notifications" class="to_do">
											@include('public.noresults', ['message' => 'No hay resultados.'])
											{{-- Render input template id="list-channels-notifications-tpl" --}}
				                      	</ul>
									</div>
								</div>
							</div>
						</div>
						<br>
						<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
							<button type="submit" class="btn btn-success btn-block">Notificar</button>
						</div>
					{!! Form::close() !!}
				</div>
			</div>
		</div>
	</div>

	{{-- List courses ---}}
	<script type="text/template" id="module-resource-course-tpl">
		<label for="resource_module">Cursos</label>
		<select name="resource_module" id="resource_module" class="form-control choice-select-autocomplete" data-ajax--url="" data-placeholder="Seleccione..." placeholder="Seleccione..." tyle="width: 100%">
		</select>
	</script>

	{{-- List channels notifications-tpl --}}
	<script type="text/template" id="list-channels-notifications-tpl">
	  	<p>
			<input type="checkbox" name="" value="" class="flat"> Schedule meeting with new client
		</p>
	</script>
@stop
