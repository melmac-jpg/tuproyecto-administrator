@extends('users.user')

@section('users.content')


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
				<div class="col-md-3 col-sm-3 col-xs-12 profile_left">
                  	<div class="profile_img">
                        <div id="crop-avatar">
							<!-- Current avatar -->
							<img class="img-responsive avatar-view" src="{{ $user->imagen_usuario }}" alt="{{ $user->user_fullname }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')">
						</div>
					</div>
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
			  	<div class="col-md-9 col-sm-9 col-xs-12">
					<div class="" role="tabpanel" data-example-id="togglable-tabs">
				  		<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
							<li role="presentation" class="active"><a href="#roles" id="roles-tab" role="tab" data-toggle="tab" aria-expanded="true">Roles</a>
							</li>
							<li role="presentation"><a href="#activities" id="activities-tab" role="tab" data-toggle="tab" aria-expanded="true">Actividad</a>
							</li>
                <li role="presentation"><a href="#mentoring" id="mentoring-tab" role="tab" data-toggle="tab" aria-expanded="true">Mentoría</a>
                </li>
				  		</ul>
				  		<div id="myTabContent" class="tab-content">
							<div role="tabpanel" class="tab-pane fade active in" id="roles" aria-labelledby="roles-tab">
							  	<!-- start user roles -->
								<div id="multiple-select">

								</div>
							  	<!-- end user roles -->
			  				</div>
							<div role="tabpanel" class="tab-pane fade" id="activities" aria-labelledby="activities-tab">
							  	<!-- start activities log -->
								<div id="activities-log">
									{{-- Render template id="activities-log-tpl" --}}
								</div>
							  	<!-- end activities log -->
			  				</div>
                <div role="tabpanel" class="tab-pane fade" id="mentoring" aria-labelledby="mentoring-tab">
                  <!-- start mentoring  tab -->
                  <section id="mentoring-content" class="mentoring-content">
                    {{-- Mentoring dinamic content  --}}

                  </section>
                  <!-- end mentoring -->
                </div>
						</div>
					</div>
				</div>
            </div>
        </div>
    </div>

	<script type="text/template" id="multiselect-tpl">
		<select multiple="multiple" class="keepOrder my-select" id="my-select" name="my-select[]" data-route="usuario.rol" data-params='{"rol":0}' data-id="<%- codigo_usuario %>">
			<% _.each(roles, function (option) { %>
				<option value="<%- option.id %>" <%- option.comparator ? 'selected' : '' %> ><%- option.title %></option>
			<% }); %>
		</select>
	</script>

	{{-- Section Detail Mentor --}}
	<script type="text/template" id="mentor-detail-tpl">
		<section id="profile-mentor-section" class="">
      {!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-mentor-profile') ) !!}

				<div id="content-profile-mentor">
							<div class="panel-content radius <%- owner ? 'editable' : '' %>">
                <div class="row">
                  <div class="col-md-12 col-xs-12">
                    <label>En qué puedo ayudar</label>
                    <% console.log(typeof(experiencia_usuario) !== 'undefined' ? experiencia_usuario : '') %>
                    <textarea name="forma_ayuda_mentoria" id="forma_ayuda_mentoria" class="form-control" data-parsley-maxlength="255" value="<%- typeof(forma_ayuda_mentoria) !== 'undefined' ?  forma_ayuda_mentoria : '' %>" ><%- typeof(forma_ayuda_mentoria) !== 'undefined' ?  forma_ayuda_mentoria : '' %></textarea>
                  </div>
                </div>
						  </div>
              <div class="panel-content radius <%- owner ? 'editable' : '' %>">
                <div class="row">
                  <div class="col-md-12 col-xs-12">
                    <label>Mi experiencia</label>
                    <textarea name="experiencia_usuario" id="experiencia_usuario" class="form-control" data-parsley-maxlength="255" value="<%- typeof(experiencia_usuario) !== 'undefined' ? experiencia_usuario : '' %>" ><%-typeof(experiencia_usuario) !== 'undefined' ? experiencia_usuario : ''  %></textarea>
                  </div>
                </div>
              </div>
          <div class="panel-content radius <%- owner ? 'editable' : '' %>">
            <div class="row">
              <div class="col-md-12 col-xs-12">
                <label>Linkedin</label>
                <input type="text" class="form-control text-center spinner-quantity" name="linkedin_usuario" id="linkedin_usuario" value="<%- typeof(linkedin_usuario) !== 'undefined' ? linkedin_usuario : '' %>">
              </div>
            </div>
          </div>
						<div class="tablet-6 columns">
							<div class="panel-content radius <%- owner ? 'editable' : '' %>">
								<div id="mentor-specialities-container" class="input-field">
									<h4 class="thin-header inst-color-secondary">{!! transtp('mentoring.create.specialties') !!}</h4>
                    <select name="codigo_especialidad" id="codigo_especialidad" class="choice-filter-specialities" placeholder="Seleccione una especialidad" data-placeholder="Seleccione una especialidad">
											<option value="" selected disabled>Seleccione una especialidad</option>
                      @foreach( App\Models\Core\Especialidad::getSpecialtiesList() as $key => $value)
                        <option value="{{ $key }}">{{ $value }}</option>
                      @endforeach
										</select>

									<div class="content-data-list content-specialities-list">
										<ul class="list-info-editing list-specialities-mentor disc text-md gray-dark-text list-highlighted">
											{{-- Render views item of specialities --}}
										</ul>
									</div>
								</div>
								<br>
								<div id="mentor-economic-sector-container" class="input-field">
									<h4 class="thin-header inst-color-secondary">{!! transtp('mentoring.create.sectors') !!}</h4>
									<% if(owner){ %>
										<select name="codigo_sector_economico" id="codigo_sector_economico" class="choice-filter-economic-sector" data-placeholder="Selecciona sector económico" placeholder="Selecciona sector económico">
											<option value="" selected disabled>Seleccione sector económico</option>
											@foreach( App\Models\Core\SectorEconomico::getSectors() as $sector)
												<option value="{{ $sector->codigo_sector_economico }}">{{ $sector->nombre_sector_economico }}</option>
											@endforeach
										</select>
									<% } %>
									<div class="content-data-list content-economic-sector-list">
										<ul class="list-info-editing list-economic-sector-mentor disc text-md gray-dark-text list-highlighted">
											{{-- Render views item of economic-sector --}}
										</ul>
									</div>
								</div>
							</div>
						</div>
          {{--PRUEBA--}}
          <div class="panel-content radius <%- owner ? 'editable' : '' %>">
            <div class="row">
              <div class="col-md-12 col-xs-12">
                <div id="wrapper-render-organizers">
                {!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-add-organizers-event', 'data-parsley-validate' => '') ) !!}
                <div class="row">
                  <div class="col-xs-12">
                    <div class="form-group">
                      <!-- Table themes course -->
                      <fieldset class="well panel-section-form" name="fields_organizers-event" id="fields_organizers-event">
                        <div class="form-group">
                          <div class="row">
                            <div class="col-md-12 col-xs-12" >
                              <div class="x_panel">
                                <div class="row">
                                  <div class="col-md-4 col-md-offset-4 col-sm-11 col-xs-9">
                                    <label>Sectores Económicos (industrias) <span class="required">*</span></label>
                                    <select name="codigo_patrocinador" id="codigo_patrocinador" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('patrocinador.index') }}"  data-placeholder="Seleccione..." placeholder="Seleccione..." data-param="list" style="width: 100%">
                                    </select>
                                  </div>
                                </div>
                                <br>
                                <div class="text-center">
                                  <button type="submit" class="btn btn-success" title="Agregar organizador"><i class="fa fa-plus"></i> Agregar</button>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="row">
                            <div class="col-md-12 col-xs-12" >
                              <div class="x_panel">
                                <div class="row">
                                  <div class="col-md-6 col-md-offset-3 col-xs-12" >
                                    <div class="x_panel">
                                      <div class="row">
                                        <div class="col-md-10 col-sm-10 col-xs-9">
                                          <h4 class="panel-title">
                                            <strong>Nombre</strong>
                                          </h4>
                                        </div>
                                        <div class="col-md-2 col-sm-2 col-xs-3">
                                          <h4 class="panel-title text-center">
                                            <strong>Acción</strong>
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="">
                                      <ul class="to_do">
                                        {{-- Render item them course id:item-organizers-tpl --}}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </fieldset>
                      <!-- end Table themes coruse-->
                    </div>
                  </div>
                </div>
                {!! Form::close() !!}
              </div>
              </div>
            </div>
          </div>

					</div>
				</div>
			{!! Form::close() !!}
		</section>
	</script>


  {{-- template item organizers --}}
  <script type="text/template" id="item-specialities-tpl">
    <% typeof(codigo_organizador_evento) !== "undefined" || (codigo_organizador_evento = this.model.cid);  %>
    <div class="row">
      <div class="col-md-10 col-sm-10 col-xs-9">
        <h4><%- nombre_patrocinador %></h4>
      </div>
      <div class="col-md-2 col-sm-2 col-xs-3">
        <div class="text-center">
          <div class="btn-group tp_btn-group">
            <button type="button" class="btn btn-default btn-xs dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
              <i class="fa fa-ellipsis-h"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-right" role="menu">
              <li>
                <a href="" title="Eliminar organizador" class="remove-theme"><i class="fa fa-trash"></i> Eliminar
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </script>



@stop
