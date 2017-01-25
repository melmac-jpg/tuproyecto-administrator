@extends('evaluation.evaluation')

@section('evaluation.content')
	{{-- ------------------ Evaluation Templates JS -------------------- --}}
	{{-- template evaluation aside filter --}}
	<script type="text/template" id="list-evaluation-tpl">
		<div class="col-md-12 col-sm-12 col-xs-12">
	        <div class="x_panel">
		        <div class="x_title">
		            <h2>Evaluación <small>Lista</small></h2>
		            <div class="clearfix"></div>
		        </div>
				<div class="x_content">
					<div class="table-responsive">
						<table class="table table-striped jambo_table bulk_action" id="browse-list-evaluation">
							<thead>
								<tr class="headings">
									<th class="column-title">Convocatoria</th>
									<th class="column-title">Evaluacion</th>
									<th class="column-title text-center"># Asignados</th>
									<th class="column-title text-center"># Evaluados</th>
									<th class="column-title text-center" ># Pendientes</th>
								</tr>
							</thead>
							@include('public.noresults', ['message' => 'No hay Evaluaciones'])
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

	{{-- item evaluation list --}}
	<script type="text/template" id="item-evaluation-list-tpl">	
        <td><a href="<%= window.Misc.urlFull(Route.route('evaluacion.show', {'evaluacion': codigo_evaluacion_emprendimiento}))%>" title="<%- nombre_evaluacion_emprendimiento %>"><%- nombre_convocatoria %>
        	</a>
        </td>
        <td><%- nombre_evaluacion_emprendimiento %></td>
        <td class="text-center"><%- contador_asignados %></td>
        <td class="text-center"><%- contador_evaluados %></td>
        <td class="text-center"><%- pendientes %></td>
	</script>

	{{-- detail evaluation --}}
	<script type="text/template" id="evaluation-detail-tpl">
   		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2><%-nombre_evaluacion_emprendimiento %> </h2>
	                		<ul class="nav navbar-right panel_toolbox">
		                      	<li>
		                      	<a href="<%= window.Misc.urlFull(Route.route('evaluacion.index'))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
		                      	</li>
		                    </ul>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<div id="evaluation-list-assignment">
                  			<div class="table-responsive">
							  	<div class="well">
					                {!! Form::open(array('route' => null,'id' => 'form-assignment-filter', 'class' =>'')) !!}
						                <div class="row">
							                <div class="col-md-4 col-sm-12 col-xs-12 form-group">
									        	<label>Emprendimiento</label>
									            <input type="text" id="emprendimiento" name="emprendimiento" class="form-control">
									        </div>
									        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
									        	<label>Email</label>
									            <input type="text" id="email" name="email" class="form-control">
									        </div>
									        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
									            <label>Evaluado</label>
									            <select id="evaluated" name="evaluated" class=" form-control" tabindex="-1">
							                        <option value="">Selecciona una opción</option>
						                            <option value="1">Si</option>
						                            <option value="2">No</option>
						                        </select>
									        </div>
									    </div>
				                        <input type="hidden" id="evaluation" name="evaluation" value="<%- codigo_evaluacion_emprendimiento %>">
				                        <div class="col-md-7 col-md-offset-5">
				                          	<button type="button" class="btn btn-default data-filter btn-sm"> Buscar</button>
						                	<button type="button" class="btn btn-default data-clean btn-sm"> Limpiar</button>
						                	@if(Auth::user()->hasRole('admin'))
							                	<button type="button" class="btn btn-success data-export btn-sm"> Exportar</button>
								           	@endif
				                        </div>
				                      	
							        {!! Form::close() !!}
							    </div>  
       						 	<br/>
	                            <!-- start user participants -->
	                            <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
	                                <thead>
		                                <tr>
				                            <th>Emprendimiento</th>
			                                <th>Evaluador</th>
			                                <th>Correo electronico</th>
			                                <th>Fase </th>
			                                <th>Fecha asignación</th>
			                                <th>Fecha evaluación</th>
		                                </tr>
	                                </thead>
	                               @include('public.noresults', ['message' => 'No hay Asignados'])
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
	</script>

	{{-- evaluation assigment list --}}
	<script type="text/template" id="evaluation-assignment-item-tpl">
        <td><%- nombre_usuario_proyecto %></td>
        <td><%- nombre_usuario %></td>
        <td><%- correo_electronico %></td>
        <td><%- nombre_fase %></td>
        <td><%- fecha_asignacion_jurado %></td>
        <td><%- fecha_resultado_evaluacion%> <%-hora_resultado_evaluacion %></td>
	</script>

	{{-- template evaluation aside filter --}}
	<script type="text/template" id="list-assignment-tpl">
		<div class="col-md-12 col-sm-12 col-xs-12">
	        <div class="x_panel">
		        <div class="x_title">
		            <h2>Asignación <small>Lista</small></h2>
		            <div class="clearfix"></div>
		        </div>
				<div class="x_content">
					<div class="table-responsive">
						<div class="well">
			                {!! Form::open(array('route' => null,'id' => 'form-list-assignment-filter', 'class' =>'form-horizontal')) !!}
		                        <div class="form-group">
				                    <label class="control-label col-md-1" for="first-name">Convocatoria</label>
				                    <div class="col-md-3">
				                        <select name="program" id="program" class="choice-select form-control select-program" required data-placeholder="Selecciona una convocatoria" placeholder="Selecciona una convocatoria">
											<option></option>
											@foreach( App\Models\Core\Convocatoria::getProgramList() as $value)
												<option value="{{ $value->key }}">{{ $value->value}}</option>
											@endforeach
										</select>
				                    </div>
				                    <label class="control-label col-md-1" for="first-name">Fase</label>
				                    <div class="col-md-3">
				                        <select name="phase" id="phase" class="choice-select form-control" required data-placeholder="Selecciona una fase" placeholder="Selecciona una fase">
											<option></option>
										</select>
				                    </div>
				                    <label class="control-label col-md-1" for="first-name">Emprendimiento</label>
				                    <div class="col-md-3">
							            <input type="text" id="emprendimiento" name="emprendimiento" class="form-control">
							        </div>
				                </div>
		                        <div class="col-md-7 col-md-offset-5">
		                          	<button type="button" class="btn btn-default data-filter btn-sm"> Buscar</button>
				                	<button type="button" class="btn btn-default data-clean btn-sm"> Limpiar</button>
		                        </div>
		                      	
					        {!! Form::close() !!}
					    </div>  
						<br/>
						<table class="table table-striped jambo_table bulk_action" id="browse-list-evaluation">
							<thead>
								<tr class="headings">
									<th class="column-title">Convocatoria</th>
									<th class="column-title">Fase</th>
									<th class="column-title">Emprendimiento</th>
									<th class="column-title"></th>
								</tr>
							</thead>
							@include('public.noresults', ['message' => 'No hay Asignaciones'])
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

	{{-- assigment list --}}
	<script type="text/template" id="assignment-item-tpl">
        <td><%- nombre_convocatoria %></td>
        <td><%- nombre_fase %></td>
        <td><%- nombre_usuario %></td>
        <td>
        	<a href="<%= window.Misc.urlFull(Route.route('evaluacion.asignacion.show', {'asignacion': codigo_registro_fase_usuario}))%>" title="Ver" class="btn btn-default btn-xs confirm-turn" data-turn="true">
    			<i class="fa fa-list"></i>
    		</a>
    	</td>
	</script>

	{{-- detail evaluation --}}
	<script type="text/template" id="assigment-detail-tpl">
	   	<div class="row">
	          <div class="col-md-12 col-sm-12 col-xs-12">
	               <div class="x_panel">
		               <div class="x_title">
		                	<h2> Detalle de la asignación </h2>
		                		<ul class="nav navbar-right panel_toolbox">
			                      	<li>
			                      	<a href="<%= window.Misc.urlFull(Route.route('evaluacion.asignacion.index'))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
			                      	</li>
			                    </ul>
		                    <div class="clearfix"></div>
		               </div>
		               <div class="x_content">
		                	<section class="panel">
			                	<div id="assignment-list-jury">
		                			{!! Form::open(array('route' => null,'id' => 'form-assignment-list-jury', 'class' =>'form-horizontal form-label-left')) !!}
				                        	<div class="panel-body">
				                        		<div class="col-md-12 col-sm-12 col-xs-12">
						                         <h3 class="green"> <%- nombre_entidad %></h3>
						                         <br />
						                         <div class="project_detail">
						                         	<div class="form-group">
							                         	<p class="title">Usuario</p>
								                         <p><%-nombre_usuario %></p>
							                         	<p class="title">Convocatoria</p>
								                         <p><%-nombre_convocatoria %></p>
								                         <p class="title">Fase</p>
								                         <p><%- nombre_fase %></p>
								                         <p class="title">Fecha Registro</p>
								                         <p><%- fecha_registro %></p>
								                    </div>
						                         </div>
						                    </div>
						                    <div class="well">
											<div class="row">
						                      		<div class="col-md-4 col-sm-12 col-xs-12 form-group">
												     <label>Correo</label>
												     <input type="text" required="required" class="form-control" placeholder="Email" id="email" name="email">
												</div>
												<div class="col-md-4 col-sm-12 col-xs-12 form-group">
												     <label>Lugar evaluación (Campo opcional)</label>
							                           	<input type="text"  name="lugar_evaluacion_jurado" id="lugar_evaluacion_jurado"  class="form-control">
							                     	</div>
							                     	<div class="col-md-4 col-sm-12 col-xs-12 form-group">
											        	<label>Fecha evaluación</label>
											            <input type="text"  id="fecha_evaluacion_jurado" name="fecha_evaluacion_jurado" class="form-control has-feedback-left datepicker">
											             <p>(Si desea establecer una fecha fija para evaluar el emprendimiento, por favor diligencie este campo.)</p>
											    	</div>
							                         <div class="col-md-7 col-md-offset-5">
							                          	<button type="submit" class="btn btn-dark add-jury">Agregar</button>
										         	</div>
							                    </div>
									   	</div>
				                          	<br /><br />
				                          	<div class="col-md-12 col-sm-12 col-xs-12">
					                          	<div class="form-group">
							                    	<!-- start Jury Assignment -->
								                  	<div class="table-responsive">
									                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
								                            	<thead>
															<tr>
																<th colspan="7" class="text-center"><%- codigo_fase == window._tp.getPhases['challenge_1.2'] ? 'Evaluadores' : 'Expertos' %> asignados</th>
															</tr>
															<tr>
																<th>Nombre</th>
																<th>Correo</th>
																<th class="text-center">Fecha asignación</th>
																<th>Lugar evaluación</th>
																<th>Fecha evaluación</th>
																<th class="text-center">Editar</th>
																<th class="text-center">Eliminar</th>
															</tr>
								                            	</thead>
							                               @include('public.noresults', ['message' => 'No hay Jurados'])
														<tbody >
															<!-- Render view  -->
														</tbody>
									                    </table>
							                            <!-- end Jury Assignment -->
						                  			</div>
							                  	</div>
							               </div>
				                        </div>
				               	{!! Form::close() !!}     
				               </div>
	                      	</section>
		               </div>
		          </div>
	        	</div>
	    	</div>            
	</script>

	{{-- jury assignment list --}}
	<script type="text/template" id="assignment-jury-item-tpl">

		<td><%- nombre_usuario %></td>
		<td><%- correo_electronico %></td>
		<td class="text-center"><%- fecha_asignacion_jurado %></td>
		<td><input type="text" name="lugar_evaluacion_<%- codigo_asignacion_jurado %>" id="lugar_evaluacion_<%- codigo_asignacion_jurado %>"  class="form-control" value="<%- lugar_evaluacion_jurado %>" ></td>
		<td><input type="text" id="fecha_evaluacion_<%- codigo_asignacion_jurado %>" name="fecha_evaluacion_<%- codigo_asignacion_jurado %>" class="form-control has-feedback-left datepicker" value="<%- fecha_evaluacion_jurado %>"> </td>
		<td class="text-center" >
			<a href="#" title="Editar" class="btn btn-default btn-xs edit-jury">
	    	   <i class="fa fa-edit"></i>
	    	</a>
		</td>
		<td class="text-center" >
			<a href="#" title="Elimnar" class="btn btn-default btn-xs remove-jury" data-turn="true">
	    		<i class="fa fa-eraser"></i>
	    	</a>
		</td>
	</script>

@stop
