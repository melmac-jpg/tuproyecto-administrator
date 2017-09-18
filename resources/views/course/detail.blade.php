{{-- views/course/detail.blade.php --}}
@extends('course.course')

@section('course.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Curso</h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
					<a href="{{ $_SERVER['HTTP_REFERER'] }}"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div class="well">
					<div class="row">
						<div class="col-md-8 col-md-offset-2 text-center">
							<div class="x_panel">
								<div>
									<img src="{{ $course->imagen_curso }}" style="width: 100%; height: auto;">
								</div>
								<div>
									<h3 class="text-left"><strong>{{ $course->nombre_curso }}</strong></h3>
								</div>
								<br>
								<div>
									<p class="text-justify">{!! $course->descripcion_curso !!}</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
@stop
