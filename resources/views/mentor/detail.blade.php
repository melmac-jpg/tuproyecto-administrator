{{-- views/mentor/detail.blade.php --}}
@extends('mentor.mentor')

@section('mentor.content')
	<div class="row">
		<div class="col-xs-12">
			<div class="x_panel">
				<div class="x_title">
					<h2>Mentoría</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
						<a href="{{ $_SERVER['HTTP_REFERER'] }}"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
				<div class="row">
					<div class="col-md-10 col-md-offset-1 col-sm-12 col-xs-12">
						<div class="x_content">
							<div class="row">
								<div class="col-md-6 col-sm-6 col-xs-12 profile_details">
		                          	<div class="well profile_view">
		                            	<div class="col-xs-12">
		                              		<h4 class="brief"><i>Mentor</i></h4>
		                              		<div class="left col-md-7 col-sm-6 col-xs-7">
		                                		<h2>{{ $mentor->nombre_mentor }}</h2>
				                                <ul class="list-unstyled tp_list-unstyled">
				                                  	<li><i class="fa fa-at"></i> {{ $mentor->correo_electronico_mentor }}</li>
				                                  	<li><i class="fa fa-user"></i> {{ $mentor->nickname_mentor }}</li>
													<li><i class="fa fa-star-half-empty"></i> {{ $mentor->promedio_evaluacion_mentor }}</li>
				                                </ul>
		                              		</div>
		                              		<div class="right col-md-5 col-sm-6 col-xs-5 text-center tp_content-image-profile">
		                                		<img src="{{ $mentor->imagen_mentor }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')" alt="" class="img-circle img-responsive">
		                              		</div>
		                            	</div>
		                          	</div>
		                        </div>
								<div class="col-md-6 col-sm-6 col-xs-12 profile_details">
		                          	<div class="well profile_view">
										<div class="col-xs-12">
											<h4 class="brief"><i>Emprendedor</i></h4>
											<div class="left col-md-7 col-sm-6 col-xs-7">
												<h2>{{ $mentor->nombre_emprendedor }}</h2>
												<ul class="list-unstyled tp_list-unstyled">
													<li><i class="fa fa-at"></i> {{ $mentor->correo_electronico_emprendedor }}</li>
													<li><i class="fa fa-user"></i> {{ $mentor->nickname_emprendedor }}</li>
													<li><i class="fa fa-star-half-empty"></i> {{ $mentor->promedio_evaluacion_emprendedor }}</li>
												</ul>
											</div>
											<div class="right col-md-5 col-sm-6 col-xs-5 text-center tp_content-image-profile">
												<img src="{{ $mentor->imagen_emprendedor }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')" alt="" class="img-circle img-responsive">
											</div>
										</div>
		                          	</div>
		                        </div>
		                	</div>
							<div class="row">
								<div class="col-md-6 col-sm-6 col-xs-12">
									<div class="x_panel">
										<p class="text-justify">
											{{ $mentor->descripcion_asesoria }}
										</p>
										<div class="clearfix"></div>
										<h3 class="brief"><i><strong>Documentos adjuntos:</strong></i></h3>
										<ul class="list-unstyled">
											@foreach($attached as $value)
												<li>
													<a href="{{ $value->direccion_adjunto }}"><i class="fa fa-download"></i> {{ $value->nombre_adjunto }}
													</a>
												</li>
											@endforeach
										</ul>
			                		</div>
		                		</div>
								<div class="col-md-6 col-sm-6 col-xs-12">
									<div id="wrapper-sale-agreement-discussion" class="panel panel-default" data-validate="true">
										<div class="panel-body">
											@include('public.noresults', ['message' => 'No hay comentarios'])
											<section id="discussion-posts-wrap" class="">
												{{-- Render Tasks template --}}
											</section>
										</div>
									</div>
		                		</div>
		                	</div>
		                </div>
                	</div>
                </div>
            </div>
        </div>
    </div>
@stop
