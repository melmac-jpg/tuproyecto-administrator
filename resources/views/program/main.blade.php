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
						<div class="wrap-pagination navbar-right">
							<!-- Render Pagination-->
						</div>
						<table class="table table-striped jambo_table bulk_action" id="browse-list-program">
							<thead>
								<tr class="headings">
									<th class="column-title">Nombre</th>
									<th class="column-title">url</th>
									<th class="column-title">Inscritos</th>
								</tr>
							</thead>
							@include('public.noresults', ['message' => 'No hay Convocatorias'])
							<tbody >
								<!-- Render view  -->
							</tbody>
						</table>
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
        <td class="text-center"><%- contador_inscritos %></td>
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
			                        <li role="presentation" class="active">
			                        	<a href="#tab_content3" role="tab" id="profile-tab2" data-toggle="tab" aria-expanded="false">Términos</a>
			                        </li>
			                        <li role="presentation" class="">
			                        	<a href="#tab_content2" role="tab" id="profile-tab" data-toggle="tab" aria-expanded="false"> Inscritos</a>
			                        </li>
		                        </ul>
		                        <div id="myTabContent" class="tab-content">
		                          	<div role="tabpanel" class="tab-pane fade" id="tab_content2" aria-labelledby="profile-tab">
		                          		<div id="participant-list-program">
				                            <!-- start user participants -->
				                            <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
				                                <thead>
					                                <tr>
						                                <th>#</th>
						                                <th>Nombre Proyecto</th>
						                                <th>Nombre Usuario</th>
						                                <th>Correo</th>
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
			                        <div role="tabpanel" class="tab-pane fade active in" id="tab_content3" aria-labelledby="profile-tab">
			                            <p><%= terminos_convocatoria %></p>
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
        <td><%- codigo_usuario %></td>
        <td><%- nombre_entidad %></td>
        <td><%- nombre_usuario %></td>
        <td><%- correo_electronico%></td>
        <td>
        	<a href="<%- window.Misc.urlFull(Route.route('convocatoria.report', {'c': codigo_convocatoria, 'u': codigo_usuario})) %>" title="Ver reporte">
        		<i class="fa fa-file-pdf-o"></i>
        	</a>
        </td>
	</script>

@stop
