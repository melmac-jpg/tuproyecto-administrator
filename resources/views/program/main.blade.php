@extends('program.program')

@section('program.content')
	{{-- ------------------ Program Templates JS -------------------- --}}
	{{-- template program aside filter --}}
	<script type="text/template" id="list-program-tpl">
		<div class="col-md-12 col-sm-12 col-xs-12">
	        <div class="x_panel">
		        <div class="x_title">
		            <h2>Convocatoria <small>Lista</small></h2>
		            <div class="clearfix"></div>
		        </div>
				<div class="x_content">
					<div class="table-responsive">
						<table class="table table-striped jambo_table bulk_action" id="browse-list-program">
							<thead>
								<tr class="headings">
									<th class="column-title">Nombre</th>
									<th class="column-title">url</th>
									<th class="column-title text-center">Inscritos</th>
								</tr>
							</thead>
							@include('public.noresults', ['message' => 'No hay Convocatorias'])
							<tbody >
								<!-- Render view  -->
							</tbody>
						</table>
						<div class="wrap-pagination navbar-right">
							<!-- Render Pagination-->
						</div>
					</div>
				</div>
			</div>
		</div>
	</script>

	{{-- item program list --}}
	<script type="text/template" id="item-program-list-tpl">
        <td>
        	<a href="<%= window.Misc.urlFull(Route.route('convocatoria.show', {'convocatoria': codigo_convocatoria}))%>" title="<%- nombre_convocatoria %>"><%- nombre_convocatoria %>
        	</a>
        </td>
        <td><%- url_convocatoria %></td>
        <td class="text-center">
        	<a href="<%= window.Misc.urlFull(Route.route('convocatoria.show', {'convocatoria': codigo_convocatoria, 'tab': 'inscritos'}))%>" title="<%- nombre_convocatoria %>"> <%- contador_inscritos %>
        	</a>
        </td>
	</script>

	{{-- Detail program view --}}
	<script type="text/template" id="program-detail-tpl">
        <div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Vista <small>convocatoria</small></h2>
	                		<ul class="nav navbar-right panel_toolbox">
		                      	<li>
		                      	<a href="<%= window.Misc.urlFull(Route.route('convocatoria.index'))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
		                      	</li>
		                    </ul>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                    <div class="col-md-3 col-sm-3 col-xs-12 profile_left">
	                      	<div class="profile_img">
	                        	<div id="crop-avatar">
		                          	<!-- Current avatar -->
		                          	<img class="img-responsive avatar-view" src="<%- imagen_convocatoria %>" alt="Avatar" title="Change the avatar">
		                        </div>
	                      	</div>
	                    </div>
	                    <div class="col-md-9 col-sm-9 col-xs-12">
	                      	<h3><%- nombre_convocatoria %></h3>
	                      	<ul class="list-unstyled user_data">
		                        <li>
	                        		<i class="fa fa-users"></i> Total inscritos <strong> <%- contador_inscritos %></strong>
		                        </li>
		                        <li class="m-top-xs">
		                          <i class="fa fa-external-link user-profile-icon"></i>
		                          <a href="<%- url_convocatoria %>" target="_blank"><%- nombre_convocatoria %></a>
		                        </li>
	                        </ul>
	                	</div>
		                <br/>
	                    <div class="col-md-12 col-sm-12 col-xs-12">
	                      	<div class="" role="tabpanel" data-example-id="togglable-tabs">
		                        <ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
			                        <li role="presentation" class="<%- dataFilter.tab == 'general' ? 'active' : '' %>">
			                        	<a href="#tab_general" role="tab" id="general-tab" data-toggle="tab" aria-expanded="false">General</a>
			                        </li>
			                        <li role="presentation" class="<%- dataFilter.tab == 'terminos' ? 'active' : '' %>">
			                        	<a href="#tab_terminos" role="tab" id="terminos-tab" data-toggle="tab" aria-expanded="false">Términos</a>
			                        </li>
			                        <li role="presentation" class="<%- dataFilter.tab == 'inscritos' ? 'active' : '' %>">
			                        	<a href="#tab_inscritos" role="tab" id="inscritos-tab" data-toggle="tab" aria-expanded="false"> Inscritos</a>
			                        </li>
		                        </ul>
		                        <div id="myTabContent" class="tab-content">
			                        <div role="tabpanel" class="tab-pane fade <%- dataFilter.tab == 'general' ? 'active in' : '' %>" id="tab_general" aria-labelledby="profile-tab">
			                            <p><%= descripcion_convocatoria %></p>
			                        </div>
			                        <div role="tabpanel" class="tab-pane fade <%- dataFilter.tab == 'terminos' ? 'active in' : '' %>" id="tab_terminos" aria-labelledby="profile-tab">
			                            <p><%= terminos_convocatoria %></p>
			                        </div>
		                          	<div role="tabpanel" class="tab-pane fade <%- dataFilter.tab == 'inscritos' ? 'active in' : '' %>" id="tab_inscritos" aria-labelledby="profile-tab">
		                          		<div id="participant-list-program">
		                          			<div class="table-responsive">
											  	<div class="well">
									                {!! Form::open(array('route' => 'convocatoria.reporte.store','id' => 'form-participants-filter')) !!}
								                        <div class="control-group">
								                            <!--<div class="controls">
									                            <div class="col-md-3 xdisplay_inputx form-group has-feedback">
									                                <input type="text" id="fecha_inicio" name="fecha_inicio" class="form-control has-feedback-left datepicker" placeholder="Fecha Inicio">
									                                <span class="fa fa-calendar-o form-control-feedback left" aria-hidden="true"></span>
									                            </div>
									                            <div class="col-md-3 xdisplay_inputx form-group has-feedback">
									                                <input type="text" id="fecha_fin" name="fecha_fin" class="form-control has-feedback-left datepicker" placeholder="Fecha Fin">
									                                <span class="fa fa-calendar-o form-control-feedback left" aria-hidden="true"></span>
									                            </div>
								                            </div>-->
											                <div class="col-md-3 col-sm-4 col-xs-12 form-group has-feedback">
										                        <input type="text" class="form-control has-feedback-left" id="email" name="email" placeholder="Correo">
										                        <span class="fa fa-envelope form-control-feedback left" aria-hidden="true"></span>
									                      	</div>
									                      	<div class="col-md-3 col-sm-4 col-xs-12 form-group">
										                       <select id="visualizacion" name="visualizacion" class="choice-select form-control" tabindex="-1">
										                            <option></option>
										                            <option value="true">Si</option>
										                            <option value="false">No</option>
										                        </select>
									                      	</div>
								                        </div>
								                         <div class="control-group">
									                      	<div class="col-md-3 col-sm-4 col-xs-12 form-group">
										                       <select id="sortby" name="sortby" class="choice-select form-control" tabindex="-1">
										                            <option></option>
										                            <option value=">">Mayor</option>
										                            <option value="<">Menor</option>
										                            <option value="=">Igual</option>
										                            <option value=">=">Mayor igual</option>
										                            <option value="<=">Menor igual</option>
										                        </select>
									                      	</div>
									                      	<div class="col-md-3 col-sm-4 col-xs-12 form-group">
									                      		<input type="number" name="scoring" id="scoring" step="0.5"   class="form-control">
									                      	</div>
								                        </div>
								                        <input type="hidden" id="e" name="e" value="<%- codigo_encuesta %>">
								                        <input type="hidden" id="program" name="program" value="<%- codigo_convocatoria %>">
								                        <div class="col-md-7 col-md-offset-5">
								                          	<button type="button" class="btn btn-default data-filter btn-sm"> Buscar</button>
										                	<button type="button" class="btn btn-default data-clean btn-sm"> Limpiar</button>
												        	{!! Form::submit('Exportar', array('class' => 'btn btn-success btn-sm')) !!}
								                        </div>
								                      	
											        {!! Form::close() !!}
											    </div>  
		               						 	<br/>
					                            <!-- start user participants -->
					                            <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
					                                <thead>
						                                <tr>
							                                <% if( codigo_orientacion_convocatoria == window._tp.orientationProgram['entity']) {  %>
								                                <th>Nombre proyecto</th>
								                            <% } %>    
							                                <th>Nombre usuario</th>
							                                <th>Correo</th>
							                                <th>Fecha registro</th>
							                                <th>Puntaje</th>
							                                <th>&nbsp;</th>
							                                <th>&nbsp;</th>
							                                <th>&nbsp;</th>
						                                </tr>
					                                </thead>
					                               @include('public.noresults', ['message' => 'No hay Inscritos'])
													<tbody >
														<!-- Render view  -->
													</tbody>
					                            </table>
					                            <div class="wrap-pagination navbar-right">
													<!-- Render Pagination-->
												</div>
					                            <!-- end user participants -->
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
	</script>

	{{-- participant program list --}}
	<script type="text/template" id="participant-program-item-tpl">
       	<% if( codigo_orientacion_convocatoria == window._tp.orientationProgram['entity']) {  %>
        	<td><%- nombre_entidad %></td>
        <% }%>
        <td><%- nombre_usuario %></td>
        <td><%- correo_electronico %></td>
        <td><%- fecha_registro %> <%- hora_registro_fase_usuario %></td>
        <td><%- total_evaluation %></td>
        <td>
        	<div id="buttons-turn">
				{{-- Render buttoms--}}
			</div>
        </td>
        <td>
			<a href="<%- window.Misc.urlPlatform('encuesta/revision/'+url_encuesta+'/'+codigo_usuario) %>" title="Ver aplicación" class="btn btn-default btn-xs" target="blank">
        		<i class="fa fa-file-text"></i>
        	</a>
        </td>
        <td>
			<a href="<%- window.Misc.urlPlatform('proyecto/'+nickname_usuario+'/convocatorias') %>" title="Ver resultado" class="btn btn-default btn-xs" target="blank">
        		<i class="fa fa-tachometer"></i>
        	</a>
        </td>
   
	</script>

	{{-- Buttons turn --}}
	<script type="text/template" id="turn-buttons-tpl">
		<% if( visualizacion_usuario ) { %>
			<a href="#" title="Desactivar visualización" class="btn btn-default btn-xs confirm-turn" data-turn="false">
    			<i class="fa fa-toggle-on"></i>
    		</a>
		<% }else { %>
			<a href="#" title="Activar visualización" class="btn btn-default btn-xs confirm-turn" data-turn="true">
    			<i class="fa fa-toggle-off"></i>
    		</a>
		<% } %>
	</script>

@stop
