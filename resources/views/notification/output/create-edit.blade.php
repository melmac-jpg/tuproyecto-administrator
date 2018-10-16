{{-- views/notification/output/create-edit.blade.php --}}
@extends('notification.output.output')

@section('output.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Notificación</h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content section_content">
				<div class="well">
					{!! Form::open(array('route' => null,'id' => 'form-output-notifications', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
						<div class="row">
							<div class="col-md-4 col-md-offset-4 col-sm-4 col-xs-12">
								<label>Tipo <span class="required">*</span></label>
								<select type="text" name="tipo_notificacion" id="tipo_notificacion" class="form-control">
									{{--  <option value="">Seleccione...</option>  --}}
									@foreach ($types as $key => $type)
										<option value="{{ $key }}" {{ App\Models\Core\Notificacion::getTypeNotification('text') == $key ? 'selected' : '' }} >{{ $type }}</option>
									@endforeach
								</select>
							</div>
						</div>
						<div class="row">
							<div class="col-md-4 col-md-offset-4 col-sm-4 col-xs-12">
								<label for="texto_notificacion">Texto <span class="required">*</span></label>
								<textarea name="texto_notificacion" id="texto_notificacion" required="required" class="form-control" data-parsley-maxlength="180" required></textarea>
							</div>
						</div>
						<div class="row">						
							<div class="col-md-4 col-md-offset-4 col-sm-4 col-xs-12">
								<div id="type-notification">
									{{-- Render type notification --}}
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

	{{-- Type text notification ---}}
	<script type="text/template" id="type-text-notification-tpl">
		<div id="section-text-notification">
			<div class="row">
				<div class="col-md-12">
					<label for="fullname">Url</label>
					<input type="text" id="fullname" class="form-control" name="fullname" required="">
				</div>
			</div>
		</div>
	</script>

	{{-- Type module notification ---}}
	<script type="text/template" id="type-module-notification-tpl">
		<div id="section-module-notification">
			<div class="row">
				<div class="col-md-4 col-md-offset-2 col-sm-4 col-xs-12">
					<label>Módulo <span class="required">*</span></label>
					<select type="text" name="codigo_modulo" id="codigo_modulo" class="form-control">
						<option value="">Seleccione...</option>
						
					</select>
				</div>
				<div class="col-md-4 col-sm-4 col-xs-12">
					<div id="module-resource">

					</div>
				</div>
			</div>
		</div>
	</script>

@stop
