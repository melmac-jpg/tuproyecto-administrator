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
				<div class="x_content">
					<div class="row">
						<div class="col-md-6 col-sm-6 col-xs-12 profile_details">
                          	<div class="well profile_view">
                            	<div class="col-xs-12">
                              		<h4 class="brief"><i>Mentor</i></h4>
                              		<div class="left col-xs-7">
                                		<h2>{{ $mentor->nombre_mentor }}</h2>
		                                <ul class="list-unstyled">
		                                  	<li><i class="fa fa-building"></i> {{ $mentor->correo_electronico_mentor }}</li>
		                                  	<li><i class="fa fa-phone"></i> {{ $mentor->nickname_mentor }}</li>
		                                </ul>
                              		</div>
                              		<div class="right col-xs-5 text-center">
                                		<img src="{{ $mentor->imagen_mentor }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')" alt="" class="img-circle img-responsive">
                              		</div>
                            	</div>
								<div class="col-xs-12 bottom text-center">
                              		<div class="col-xs-12 col-sm-6 emphasis">
                                		<p class="ratings">
	                                  		<a>4.0</a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star-o"></span></a>
                                		</p>
                              		</div>
                              		<div class="col-xs-12 col-sm-6 emphasis">
                                		<button type="button" class="btn btn-primary btn-xs">
                                  			<i class="fa fa-user"> </i> Ver perfil
                                		</button>
                              		</div>
                            	</div>
                          	</div>
                        </div>
						<div class="col-md-6 col-sm-4 col-xs-12 profile_details">
                          	<div class="well profile_view">
                            	<div class="col-sm-12">
									<div class="left col-xs-7 text-center">
										<img src="{{ $mentor->imagen_emprendedor }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')" alt="" class="img-circle img-responsive">
									</div>
									<h4 class="brief"><i>Emprendedor</i></h4>
                              		<div class="right col-xs-5">
                                		<h2>{{ $mentor->nombre_emprendedor }}</h2>
                                		<ul class="list-unstyled">
                                  			<li><i class="fa fa-building"></i> {{ $mentor->correo_electronico_emprendedor }}</li>
                                  			<li><i class="fa fa-phone"></i> {{ $mentor->nickname_emprendedor }}</li>
                                		</ul>
                              		</div>
                            	</div>
                            	<div class="col-xs-12 bottom text-center">
                              		<div class="col-xs-12 col-sm-6 emphasis">
                                		<p class="ratings">
	                                  		<a>4.0</a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star"></span></a>
	                                  		<a href="#"><span class="fa fa-star-o"></span></a>
                                		</p>
                              		</div>
                              		<div class="col-xs-12 col-sm-6 emphasis">
                                		<button type="button" class="btn btn-primary btn-xs">
                                  			<i class="fa fa-user"> </i> Ver perfil
                                		</button>
                              		</div>
                            	</div>
                          	</div>
                        </div>
                	</div>
					<div class="row">
						<div class="col-md-6 col-sm-6 col-xs-12">
							<div class="x_panel">
								<h4 class="brief"><i>Emprendimiento:</i></h4>
								<p class="text-justify">
									{{ $mentor->descripcion_asesoria }}
								</p>
								<div class="clearfix"></div>
								<h4 class="brief"><i>Documentos adjuntos:</i></h4>
	                		</div>
                		</div>
						<div class="col-md-6 col-sm-6 col-xs-12">
							<div class="x_panel">

                			</div>
                		</div>
                	</div>
                </div>
            </div>
        </div>
    </div>
@stop
