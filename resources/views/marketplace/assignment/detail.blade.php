{{-- views/marketplace/assignment/detail.blade.php --}}
@extends('marketplace.assignment.assignment')

@section('assignment.detail.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Asignación de integrantes <small>({{ $register->nombre_fase }})</small></h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
						<a href="{{ route('marketplace.asignaciones.index') }}"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			{{-- {{ dd($register) }} --}}
			<div class="x_content">
				{{-- <h1>Detalle de la asignación {{ $register->codigo_registro_fase_usuario }}</h1> --}}
				<section id="marketplace-assignment-info" class="panel">
					<div class="well">
						<h3 class="green">{{ $register->nombre_usuario }}</h3>
						<dl class="">
							<dt>Usuario</dt>
							<dd>
								<p>{{ $register->nombre_usuario_creador }}</p>
							</dd>
							<dt>Fecha registro</dt>
							<dd>
								<p>{{ $register->fecha_registro_convocatoria }}</p>
							</dd>
						</dl>

						{!! Form::open(array('route' => null, 'id' => 'form-product-filter', 'data-parsley-validate' => '')) !!}
							<div class="row">
								<div class="col-md-4 col-xs-12 item form-group">
									<label>Correo <span class="required">*</span></label>
									<input type="email" required="required" class="form-control" placeholder="Email" id="email" name="email">
								</div>
							</div>
							<div class="row">
								<div class="col-md-7 col-md-offset-5">
									{!! Form::submit('Agregar', array('class' => 'btn btn-dark add-jury')); !!}
								</div>
							</div>
						{!! Form::close() !!}
					</div>
				</section>
			</div>
		</div>
	</div>
@stop
