{{-- views/program/create-edit.blade.php --}}
@extends('program.program')

@section('program.content')

	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content">
				<div class="x_title">
					<h2>Rol</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
							<a href="{{route('rol.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<div class="well">
					{!! Form::open(array('route' => null,'id' => 'form-role', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
						<div class="row">
							<div class="col-md-3 col-md-offset-3 col-sm-6 col-xs-12">
								<label>Nombre</label>
								<input type="text" name="title" id="title" class="form-control" value="{{ isset($role) ? $role->title : '' }}" required>
							</div>
							<div class="col-md-3 col-sm-6 col-xs-12">
								<label>Descripción</label>
								<textarea type="text" name="description" id="description" class="form-control" data-parsley-maxlength="200" value="{{ isset($role) ? $role->description : '' }}" required>{{ isset($role) ? $role->description : '' }}</textarea>
							</div>
						</div>
						<br>
						<div class="row">
							<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
								<button type="submit" class="btn btn-success btn-block">{{ isset($role) ? 'Editar' : 'Guardar' }}</button>
							</div>
						</div>
					{!! Form::close() !!}
				</div>
			</div>
		</div>
	</div>
@stop
