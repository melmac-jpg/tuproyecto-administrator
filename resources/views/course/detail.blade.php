{{-- views/course/detail.blade.php --}}
@extends('course.course')

@section('course.content')
	<div class="row">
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
					<div class="row">
						<div class="col-md-3 col-sm-3 col-xs-12 profile_left">
			               	<div class="profile_img">
			                 	<div id="crop-avatar">
									<img class="img-responsive avatar-view" src="{{ $course->imagen_curso }}" style="width: 100%; height: auto;">
								</div>
							</div>
						</div>
						<div class="col-md-9 col-sm-9 col-xs-12">
							<div class="row">
								<div class="col-md-9 col-sm-9 col-xs-12">
									<h3 class="text-left"><strong>{{ $course->nombre_curso }}</strong></h3>
									<ul class="list-unstyled user_data">
										<li>
											@if($course->codigo_orientacion_curso == App\Models\Aprende\OrientacionCurso::courseOrientation('internal'))
												<i class="fa fa-users"></i> Total inscritos <strong> {{ $course->contador_inscritos }} </strong>
											@endif
										</li>
										<li class="m-top-xs">
											<i class="fa fa-external-link user-profile-icon"></i>
											<a class="target-link" href='{{ $course->codigo_orientacion_curso == App\Models\Aprende\OrientacionCurso::courseOrientation('internal') ? urlPlatform("/aprende/$course->url_tipo_curso/$course->nombre_categoria_curso/$course->url_curso") : $course->url_externa_curso }}' target="_blank">{{ $course->nombre_curso }}</a>
										</li>
									</ul>
								</div>
							</div>
							<div class="row">
								<div class="col-md-9 col-sm-9 col-xs-12">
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
