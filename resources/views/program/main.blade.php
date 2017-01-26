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
										  	<div class="well">
									            {!! Form::open(array('route' => null,'id' => 'form-participants-filter', 'class' =>'')) !!}
													<div class="row">
										                <div class="col-md-4 col-sm-12 col-xs-12 form-group">
												        	<label>Email</label>
												            <input type="text" id="email" name="email" class="form-control">
												        </div>
												        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
												            <label>Fase</label>
												            <select name="phase" id="phase" class="form-control"  data-placeholder="Selecciona una fase" placeholder="Selecciona una fase" tabindex="-1" required>
												             		<option value="1">General</option>
																	<% _.each(phases, function (option) { %>
																		<option value="<%- option.key %>"><%- option.value %></option>
																	<% }); %>
															</select>
												         </div>
												        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
												            <label>Notificado</label>
												            <select id="visualizacion" name="visualizacion" class="form-control" tabindex="-1">
									                           <option value="">Selecciona una opción</option>
									                           <option value="true">Si</option>
									                           <option value="false">No</option>
										                  </select>
												        </div>
							                      		<div class="col-md-4 col-sm-12 col-xs-12 form-group">
													        <label>Orden</label>
													        <select id="sortby" name="sortby" class="form-control" tabindex="-1">
							                            		<option value="">Selecciona un orden</option>
								                            	<option value=">">Mayor</option>
								                           		<option value="<">Menor</option>
								                            	<option value="=">Igual</option>
								                            	<option value=">=">Mayor igual</option>
								                            	<option value="<=">Menor igual</option>
								                           </select>
													    </div>
													    <div class="col-md-4 col-sm-12 col-xs-12 form-group">
													            <label>Scoring</label>
								                           <input type="number" name="scoring" id="scoring" step="0.5"   class="form-control">
								                     	</div>
								                     	<div class="col-md-4 col-sm-12 col-xs-12 form-group">
												        	<label>Emprendimiento</label>
												            <input type="text" id="emprendimiento" name="emprendimiento" class="form-control">
												        </div>
								                    </div>
								                    <input type="hidden" name="program" id="program" value="<%-codigo_convocatoria %>">
							                        <div class="col-md-7 col-md-offset-5">
							                          	<button type="submit" class="btn btn-default data-filter btn-sm"> Buscar</button>
									                	<button type="button" class="btn btn-default data-clean btn-sm"> Limpiar</button>
									                	@if(Auth::user()->hasRole('admin'))
									                		<button type="button" class="btn btn-success data-export btn-sm"> Exportar</button>
										           		@endif
										            </div>
											    {!! Form::close() !!}
										   	</div>
			        						<br/>

						                    <!-- start user participants -->
							                <div class="table-responsive">
							                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
					                                <thead>
														<tr>
															<% if( codigo_orientacion_convocatoria == window._tp.orientationProgram['entity']) {  %>
															<th>Nombre proyecto</th>
															<% } %>
															<th>Nombre usuario</th>
															<th>Correo</th>
															<th>Registro</th>
															<th>Fase</th>
															<% if( codigo_convocatoria == window._tp.getProgram['invitation_entrepreneurs']) {  %>
																<th>Puntaje</th>
																<th>&nbsp;</th>
															<% } %>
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
		<td><%- nombre_fase %> </td>
		<% if( codigo_convocatoria == window._tp.getProgram['invitation_entrepreneurs']) {  %>
			<td><%- total_evaluation %></td>
		<% }%>
		@if(Auth::user()->hasRole('admin'))
			<% if( codigo_convocatoria == window._tp.getProgram['invitation_entrepreneurs']) {  %>
				<td>
					<div id="buttons-turn">
					{{-- Render buttoms--}}
					</div>
				</td>
			<% }%>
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
		@endif
		@if(Auth::user()->hasRole(['admin', 'documentador']))
			<td>
				<% if( codigo_fase == window._tp.getPhases['two_challenge']) {  %>
						<a href="<%= window.Misc.urlFull(Route.route('convocatoria.fase.documentador.show', {'documentador': codigo_registro_fase_usuario}))%>" class="btn btn-default btn-sm" target="_blank" >documentador</a>
				<% } %>
			</td>
		@endif
	</script>

	{{-- Buttons turn --}}
	<script type="text/template" id="turn-buttons-tpl">
		<% if( visualizacion_usuario ) { %>
			<a href="#" title="Desactivar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="false">
    			<i class="fa fa-toggle-on"></i>
    		</a>
		<% }else { %>
			<a href="#" title="Activar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="true">
    			<i class="fa fa-toggle-off"></i>
    		</a>
		<% } %>
	</script>

	{{-- Detail documenter view --}}
	<script type="text/template" id="program-documenter-tpl">
      	<div class="row">
         	<div class="col-md-12 col-sm-12 col-xs-12">
            	<div class="x_panel">
	            <div class="x_title">
                	<h2>Vista <small>Documentador</small></h2>
                		<ul class="nav navbar-right panel_toolbox">
	                      	<li>
	                      	<a href="<%= window.Misc.urlFull(Route.route('convocatoria.show', {'convocatoria': codigo_convocatoria, 'tab': 'inscritos'}))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
	                      	</li>
	                    </ul>
                	<div class="clearfix"></div>
                </div>
	            <div class="x_content">
	            	<div class="form-group">
	                	<div class="col-md-12 col-sm-12 col-xs-12">
	                		<h3 class="text-center"><%- nombre_usuario %></h3>
	                	</div>
	                </div>
	            	{!! Form::open(array('route' => null,'id' => 'form-documenter', 'class' =>'form-horizontal form-label-left')) !!}
	            		<div class="form-group">
	            			<label class="control-label col-md-1" for=""></label>
		                    <div class="col-md-10 col-sm-2 col-xs-12" >
				  			  	<div class="table-responsive">
				                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
			                            <thead>
											<tr>
												<th colspan="100%" class="text-center">Totalidad componentes evaluados</th>
											</tr>
											<tr>
												<th class="text-left"><h4><%- Math.round(promedio_total) %>%</h4></th>
												<th class="text-center">TOTAL</th>
												<% _.each(experts, function(expert){%>
													<th class="text-center"><%- expert.nombre_usuario %></th>
												<% }) %>
											</tr>
			                           	</thead>
			                           	<tbody>
											<% _.each(grupos, function(group){ %>
												<thead>
												<tr>
													<th class="text-left"><%- group.nombre_grupo_item_eval %></th>
													<th class="text-center"><%- group.promedio_total_grupo %></th>
													<!-- Totales -->
													<% _.each(group.totales, function(total){ %>
														<th class="text-right"><%- total.valor_experto %></th>
													<% }) %>
												</tr>
												</thead>
												<% _.each(group.items, function(item){ %>
													<tr>
														<td class="text-left" colspan="2">
															<%- item.nombre_grup_opc_eval_pregunta %>
														</td>
														<% _.each(item.answers, function(answer){%>
															<td class="text-right"><%- answer.valor_experto %></td>
														<% }) %>
													</tr>
												<% }) %>
											<% }) %>
										</tbody>
				                    </table>
	                  			</div>
							</div>
		                </div>

		                <div class="form-group">
		                	<label class="control-label col-md-1" for="">
		                    </label>
		                    <div class="col-md-10 col-sm-2 col-xs-12" >
			                    <div id="result-list-evaluation">
			                    	<!-- start Categories Product -->
				                  	<div class="table-responsive">
					                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
				                            <thead>
												<tr>
													<th colspan="2" class="text-center">Recomendaciones sugeridas por los evaluadores</th>
												</tr>
												<tr>
													<th>Evaluador</th>
													<th>Comentario</th>
												</tr>
				                            </thead>
			                               @include('public.noresults', ['message' => 'No hay Evaluaciones'])
											<tbody >
												<!-- Render view  -->
											</tbody>
					                    </table>
			                            <!-- end Result Evaluations -->
		                  			</div>
		                  		</div>
		                  	</div>
	                  	</div>

	                  	<div class="form-group">
	            			<label class="control-label col-md-1" for=""></label>
		                    <div class="col-md-10 col-sm-2 col-xs-12" >
					            <div class="table-responsive">
				                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
			                            <thead>
											<tr>
												<th colspan="100%" class="text-center"> Comentarios </th>
											</tr>
			                           	</thead>
		                            	<tbody>
										<% _.each(grupos, function(group){ %>
											<tr>
												<td class="text-left">
													<%- group.nombre_grupo_item_eval %>
												</td>
												<td class="text-left">
													<textarea class="resizable_textarea form-control" placeholder="Escriba su comentario" id="texto_comentario_documentador_<%-group.codigo_grupo_item_eval %>" name="texto_comentario_documentador_<%- group.codigo_grupo_item_eval %>" required> <%- group.texto_comentario_documentador %></textarea>
												</td>
											</tr>
										<% }) %>
										<tr>
											<td class="text-left">General</td>
											<td class="text-left">
												<textarea class="resizable_textarea form-control" placeholder="Escriba su comentario" id="observaciones_registro_fase_usuario" name="observaciones_registro_fase_usuario"><%-observaciones_registro_fase_usuario%></textarea>
											</td>
										</tr>
										</tbody>
				                    </table>
	                  			</div>
	                  		</div>
		                </div>

		                <div class="form-group">
		                	<div class="col-md-12 col-sm-12 col-xs-12">
		                		<h3 class="text-center">Tipo llave de acceso</h3>
		                		<h3 class="text-center"><%- llaves_acceso %></h3>
		                	</div>
		                </div>

		                <div class="form-group">
		                	<label class="control-label col-md-1" for=""></label>
		                    <div class="col-md-10 col-sm-2 col-xs-12" >
			                    <div id="categories-list-product">
			                    	<!-- start Categories Product -->
				                  	<div class="table-responsive">
					                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
				                            <thead>
												<tr>
													<th colspan="2" class="text-center">Categorias de servicios especializados</th>
												</tr>
												<tr>
													<th class="text-center">Seleccionar</th>
													<th>Categoria</th>
												</tr>
				                            </thead>
			                               @include('public.noresults', ['message' => 'No hay Categorias'])
											<tbody >
												<!-- Render view  -->
											</tbody>
					                    </table>
			                            <!-- end Categories Product -->
		                  			</div>
		                  		</div>
		                  	</div>
	                  	</div>

	                  	<div class="form-group">
							<div class="col-md-2 col-md-offset-4">
		                      	<button type="submit" class="btn btn-block btn-success data-filter">Guardar</button>
							</div>
							<div class="col-md-2">
								<a href="<%- window.Misc.urlFull(Route.route('documentador.exportar', {'register': codigo_registro_fase_usuario })) %>" class="btn btn-block btn-primary"><i class="fa fa-download"></i> Generar PDF</a>
							</div>
						</div>

		            {!! Form::close() !!}
	            </div>
	        </div>
	    </div>
	</script>

	{{-- category product list --}}
	<script type="text/template" id="category-product-item-tpl">
		<td>
			<div class="checkbox text-center">
            	<label>
              		<input type="checkbox" class="valid-checkbox" name="codigo_categoria_producto_<%-codigo_categoria_producto%>" id="codigo_categoria_producto_<%-codigo_categoria_producto%>" value='<%-codigo_categoria_producto%>' <%- cod_categoria == codigo_categoria_producto ? 'checked' : '' %> >
            	</label>
          	</div>
          </td>
		<td><%- nombre_categoria_producto %></td>
	</script>

	{{-- result evaluation list --}}
	<script type="text/template" id="result-evaluation-item-tpl">
		<td><%- nombre_usuario %></td>
		<td><%- comentario_resultado_evaluacion %></td>
	</script>

@stop
