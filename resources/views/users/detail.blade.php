@extends('users.user')

@section('users.content')
	{{-- ------------------ Program Templates JS -------------------- --}}

	{{-- Detail program view --}}
    <div class="col-md-12 col-sm-12 col-xs-12">
        <div class="x_panel">
            <div class="x_title">
            	<h2>Vista <small>Usuario</small></h2>
        		<ul class="nav navbar-right panel_toolbox">
                  	<li>
                  		<a href="{{route('usuario.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
                  	</li>
                </ul>
            	<div class="clearfix"></div>
            </div>
            <div class="x_content">
				<div class="x_content">
				  	<div class="col-lg-2 col-md-3 col-sm-12 col-xs-12 profile_left">
						<div class="row">
							<div class="profile_img col-md-12 col-sm-5 col-xs-12">
								<div id="crop-avatar">
									<!-- Current avatar -->
									<img class="img-responsive avatar-view" src="{{ $user->imagen_usuario }}" alt="{{ $user->user_fullname }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')">
								</div>
							</div>
							<div class="profile_content col-md-12 col-sm-7 col-xs-12">
								<h3>{{ ucwords( strtolower($user->user_fullname) ) }}</h3>

								<ul class="list-unstyled user_data">
									<li>
										<i class="fa fa-user user-profile-icon"></i> {{ $user->nickname_usuario }}
									</li>
									<li>
										<i class="fa fa-map-marker user-profile-icon"></i> {{ $user->direccion_usuario }}
									</li>
									<li>
										<i class="fa fa-briefcase user-profile-icon"></i> {{ $user->profesion_usuario }}
									</li>
									<li class="m-top-xs">
										<i class="fa fa-at user-profile-icon"></i>
										<a href="mailto:{{ $user->correo_electronico }}" target="_top">{{ $user->correo_electronico }}</a>
									</li>
									<li>
										<i class="fa fa-calendar user-profile-icon"></i> {{ date( 'j F, Y', strtotime($user->fecha_nacimiento_usuario) ) }}
									</li>
									<li>
										<i class="fa fa-phone user-profile-icon"></i> {{ $user->telefono_usuario }}
									</li>
									<li>
										<i class="fa fa-mobile user-profile-icon"></i> {{ $user->movil_usuario }}
									</li>
								</ul>
							</div>
						</div>
					{{-- <a class="btn btn-success"><i class="fa fa-edit m-right-xs"></i>Edit Profile</a>
					<br /> --}}
				  	</div>
				  	<div class="col-lg-10 col-md-9 col-sm-12 col-xs-12">
						<div class="" role="tabpanel" data-example-id="togglable-tabs">
					  		<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
								<li role="presentation" class="active"><a href="#roles" id="home-tab" role="tab" data-toggle="tab" aria-expanded="true">Roles</a>
								</li>
					  		</ul>
					  		<div id="myTabContent" class="tab-content">
								<div role="tabpanel" class="tab-pane fade active in" id="roles" aria-labelledby="home-tab">
								  	<!-- start user roles -->
									<div id="multiple-select">

									</div>
								  	<!-- end user roles -->
				  				</div>
							</div>
						</div>
					</div>
				</div>
            </div>
        </div>
    </div>

	<script type="text/template" id="multiselect-tpl">
		<select multiple="multiple" class="keepOrder" id="my-select" name="my-select[]" data-add-url="<%- window.Misc.urlFull(Route.route('usuario.rol.index'))%>" data-remove-url="<%- window.Misc.urlFull(Route.route('usuario.rol.destroy'))%>" data-id="<%- codigo_usuario %>">
			<% _.each(roles, function (option) { %>
				<option value="<%- option.id %>" <%- option.comparator ? 'selected' : '' %> ><%- option.title %></option>
			<% }); %>
		</select>
	</script>
@stop
