@extends('marketplace.marketplace')

@section('marketplace.content')
	{{-- ------------------ Evaluation Templates JS -------------------- --}}
	{{-- template marketplace aside filter --}}
	<script type="text/template" id="marketplace-list-tpl">
   		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Lista Productos</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<div id="content-marketplace">
						  	<div class="well">
				                {!! Form::open(array('route' => null, 'id' => 'form-product-filter', 'class' =>'')) !!}
					                <div class="row">
						                <div class="col-md-4 col-sm-12 col-xs-12 form-group">
								        	<label>Producto</label>
								            <input type="text" id="name_product" name="name_product" class="form-control">
								        </div>
								        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
								            <label>Categoria</label>
								            <select name="category" id="category" class="form-control">
							                    <option value="">Selecciona una opción</option>
									            @foreach( App\Models\Core\CategoriaProducto::getCategorylist() as $value)
													<option value="{{ $value->codigo_categoria_prod_insti }}">{{ $value->nombre_categoria_producto}}</option>
												@endforeach
											</select>
								        </div>
								        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
								            <label>Estado</label>
								            <select name="state" id="state" class="form-control">
							                    <option value="">Selecciona una opción</option>
									            @foreach( App\Models\Core\Estado::getStatelist('state_product') as $value)
													<option value="{{ $value->codigo_estado }}">{{ $value->nombre_estado}}</option>
												@endforeach
											</select>
								        </div>
								    </div>
			                        <div class="col-md-7 col-md-offset-5 ">
			                          	<button type="button" class="btn btn-default btn-search btn-sm"> Buscar</button>
			                			<button type="button" class="btn btn-default btn-clear btn-sm"> Limpiar</button>
					                	@if(Auth::user()->hasRole('admin'))
						                	<button type="button" class="btn btn-success data-export btn-sm"> Exportar</button>
							           	@endif
			                        </div>
			                      	
						        {!! Form::close() !!}
						    </div>  
   						 	<br/>
                            <!-- start products -->
              				<div class="table-responsive">
	                            <table id="products-search-table" class="table table-striped table-bordered" data-page-length="15">
	                                <thead>
		                                <tr>
				                            <th>Producto</th>
				                            <th>Categoria</th>
			                                <th>Estado</th>
		                                </tr>
	                                </thead>
									<tbody >
										<!-- Render view  -->
									</tbody>
	                            </table>
	                        </div>    
                            <!-- end user products -->
                  		</div>
	                </div>
	           </div>
        	</div>
    	</div>            
	</script>

	{{-- template marketplace aside filter --}}
	<script type="text/template" id="transactions-list-tpl">
   		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Lista Transacciones</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<div id="content-marketplace">
						  	<div class="well">
				                {!! Form::open(array('route' => null, 'id' => 'form-transactions-filter', 'class' =>'')) !!}
					                <div class="row">
						                <div class="col-md-1 col-sm-12 col-xs-12 form-group">
									        <label>Transacción</label>
				                            <input type="number" name="number_register" id="number_register" class="form-control">
				                     	</div>
						                <div class="col-md-3 col-sm-12 col-xs-12 form-group">
								        	<label>Producto</label>
								            <input type="text" id="name_product" name="name_product" class="form-control">
								        </div>
								        <div class="col-md-4 col-sm-12 col-xs-12 form-group">
								            <label>Categoria</label>
								            <select name="category" id="category" class="form-control">
							                    <option value="">Selecciona una opción</option>
									            @foreach( App\Models\Core\CategoriaProducto::getCategorylist() as $value)
													<option value="{{ $value->codigo_categoria_prod_insti }}">{{ $value->nombre_categoria_producto}}</option>
												@endforeach
											</select>
								        </div>
								        <div class="col-md-2 col-sm-12 col-xs-12 form-group">
								            <label>Estado Acuerdo</label>
								            <select name="state" id="state" class="form-control">
							                    <option value="">Selecciona una opción</option>
									            @foreach( App\Models\Core\Estado::getStatelist('state_agreement') as $value)
													<option value="{{ $value->codigo_estado }}">{{ $value->nombre_estado}}</option>
												@endforeach
											</select>
								        </div>
								        <div class="col-md-2 col-sm-12 col-xs-12 form-group">
								            <label>Estado Compra</label>
								            <select name="state_purchase" id="state_purchase" class="form-control">
							                    <option value="">Selecciona una opción</option>
									            @foreach( App\Models\Core\Estado::getStatelist('state_purchase') as $value)
													<option value="{{ $value->codigo_estado }}">{{ $value->nombre_estado}}</option>
												@endforeach
											</select>
								        </div>
								    </div>
			                        <div class="col-md-7 col-md-offset-5 ">
			                          	<button type="button" class="btn btn-default btn-search btn-sm"> Buscar</button>
			                			<button type="button" class="btn btn-default btn-clear btn-sm"> Limpiar</button>
			                			@if(Auth::user()->hasRole('admin'))
						                	<button type="button" class="btn btn-success data-export btn-sm"> Exportar</button>
							           	@endif
			                        </div>
			                      	
						        {!! Form::close() !!}
						    </div>  
   						 	<br/>
                            <!-- start transactions -->
              				<div class="table-responsive">
	                            <table id="transactions-search-table" class="table table-striped table-bordered" data-page-length="15">
	                                <thead>
		                                <tr>
				                            <th>Transacción</th>
				                            <th>Comprador</th>
				                            <th>Vendedor</th>
				                            <th>Producto</th>
				                            <th>Categoría</th>
				                            <th>Estado compra</th>
				                            <th></th>
		                                </tr>
	                                </thead>
									<tbody >
										<!-- Render view  -->
									</tbody>
	                            </table>
	                        </div>    
                            <!-- end user transactions -->
                  		</div>
	                </div>
	           </div>
        	</div>
    	</div>            
	</script>

	{{-- Detail agreement view --}}
	<script type="text/template" id="marketplace-agreement-tpl">
		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                    <h2>Detalle<small>Acuerdo</small></h2>
	                    <ul class="nav navbar-right panel_toolbox">
	                      	<li>
	                      	<a href="<%= window.Misc.urlFull(Route.route('marketplace.transacciones.index'))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
	                      	</li>
	                    </ul>
	                	<div class="clearfix"></div>
                	</div>
                  	<div class="x_content">
                  		<div class="" role="tabpanel" data-example-id="togglable-tabs">
	                    	<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
		                        <li role="presentation" class="active">
		                        	<a href="#tab_agreement" role="tab" id="general-tab" data-toggle="tab" aria-expanded="false">Acuerdo</a>
		                        </li>
		                        <li role="presentation">
		                        	<a href="#tab_agreement_disscusion" role="tab" id="disscusion-tab" data-toggle="tab" aria-expanded="false">Comentarios</a>
		                        </li>
		                    </ul>  
		                    <div id="myTabContent" class="tab-content">
				                <div role="tabpanel" class="tab-pane fade active in " id="tab_agreement" aria-labelledby="profile-tab">
				                  	<div class="form-group">
					                	<div class="col-md-12 col-sm-12 col-xs-12">
					                		<h3 class="text-center"><%- nombre_producto %></h3>
					                		<ul class="list-unstyled user_data text-center">
						                        <li>
						                        	<p><strong>Vendedor: </strong> <%- nombre_vendedor%> </p> 
						                        </li>
						                        <li>
						                          <p><strong>Comprador: </strong> <%- nombre_comprador%> </p>
						                        </li>
						                        <li>
						                          <p><strong>Fecha Compra: </strong> <%- fecha_compra%> </p>
						                        </li>
						                        <li>
						                          <p><strong>Fecha aceptación: </strong> <%- fecha_acuerdo_aceptacion_compra %> </p>
						                        </li>
						                        <li>
						                          <p><strong>Fecha aprobación: </strong> <%- fecha_acuerdo_aprobacion_compra %> </p>
						                        </li>
						                    </ul>
					                	</div>
					                </div>
					                <% if(codigo_estado == window._tp.getStateAgreement['confirmed']) { %>
										<div class="col-md-2 col-md-offset-5">
											<h2 class="text-center" style="color:#3FC1A5"> <i class="fa fa-check"></i> Acuerdo confirmado </h2>
										</div>
									<% } %>
				                    <div class="col-md-12 col-sm-12 col-xs-12">
					                    {!! Form::open(array('route' => null,'id' => 'form-documenter', 'class' =>'form-horizontal form-label-left')) !!}
					                    	<!-- Table agreement purchase-->
						            		<div class="form-group">
						            			<label class="control-label col-md-1" for=""></label>
					                    		<div class="col-md-10 col-sm-2 col-xs-12" >
										            <div class="table-responsive">
									                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
								                            <thead>
								                            	<tr>
																	<th colspan="100%" class="text-center">Detalle</th>
																</tr>
																<tr>
																	<th class="text-left"> Alcance del servicio </th>
																	<th  class="text-left"> Resultados a lograr </th>
																</tr>
								                           	</thead>
							                            	<tbody>
																<tr>
																	<td class="text-left" >
																		<%- alcance_acuerdo_compra%>
																	</td>
																	<td class="text-left" >
																		<%- resultados_acuerdo_compra%>
																	</td>
																</tr>
															</tbody>
									                    </table>
						                  			</div>
						                  		</div>
							                </div>
							                <!-- end Table agreement purchase-->

						            		<!-- Table activity agreement-->
						            		<div class="form-group">
						            			<label class="control-label col-md-1" for=""></label>
					                    		<div class="col-md-10 col-sm-2 col-xs-12" >
										            <div class="table-responsive">
									                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
								                            <thead>
								                            	<tr>
																	<th colspan="100%" class="text-center">Actividades</th>
																</tr>
																<tr>
																	<th class="text-left"> Actividades a desarrollar </th>
																	<th  class="text-left"> Responsable </th>
																	<th class="text-center"> Fecha inicio </th>
																	<th class="text-center"> Fecha fin</th>
																	<th class="text-center"> No. sesiones trabajo presencial </th>
																	<th class="text-center"> No. sesiones trabajo virtual </th>
																</tr>
								                           	</thead>
							                            	<tbody>
															<% _.each(actividad_acuerdo, function(activity){ %>
																<tr>
																	<td class="text-left" >
																		<%- activity.desc_actividad_acuerdo %>
																	</td>
																	<td class="text-left" >
																	<% if( activity.resp_comprador_actividad) {  %>
																			Empresario
																	<% } else{%>
																			Proveedor
																	<% }%>	
																	</td>
																	<td class="text-center" >
																		<%- activity.fecha_inicial_actividad_acuerdo %>
																	</td>
																	<td class="text-center" >
																		<%- activity.fecha_final_actividad_acuerdo %>
																	</td>
																	<td class="text-center" >
																		<%- activity.sesiones_presencial %>
																	</td>
																	<td class="text-center" >
																		<%- activity.sesiones_virtual %>
																	</td>
																</tr>
															<% }) %>
															</tbody>
									                    </table>
						                  			</div>
						                  		</div>
							                </div>
							                <!-- end Table activity agreement-->

							                <!-- Table deliverable agreement-->
							                <div class="form-group">
							                	<label class="control-label col-md-1" for=""></label>
					                    		<div class="col-md-10 col-sm-2 col-xs-12" >
										            <div class="table-responsive">
									                    <table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
								                            <thead>
								                            	<tr>
																	<th colspan="100%" class="text-center">Entregables</th>
																</tr>
																<tr>
																	<th class="text-left"> Entregables acordados</th>
																	<th class="text-right"> Adjuntos</th>
																</tr>
								                           	</thead>
							                            	<tbody>
															<% _.each(entregable_acuerdo, function(deliverable){ %>
																<tr>
																	<td class="text-left" >
																		<%- deliverable.descripcion_entregable %>
																	</td>
																	<td class="text-right" >
																		<% if( deliverable.direccion_adjunto != null) {  %>
																	 		<a href="<%- deliverable.direccion_adjunto %>"> <%- deliverable.nombre_adjunto %> <span class="glyphicon glyphicon-download-alt" aria-hidden="true"></span></a>
																	 	<% }%>	
																	</td>
																</tr>
															<% }) %>
															</tbody>
									                    </table>
						                  			</div>
						                  		</div>
							                </div>
							                <!-- end Table deliverable agreement -->

							                <!-- Table user agreement-->
							                <div class="form-group">
							               		<label class="control-label col-md-1" for=""></label>
					                    		<div class="col-md-10 col-sm-2 col-xs-12" >
										            <div class="table-responsive">
									                    <table class="table table-striped jambo_table bulk_action" >
								                            <thead>
								                            	<tr>
																	<th colspan="100%" class="text-center">Asesores</th>
																</tr>
																<tr>
																	<th style="width:40%" class="text-left"> Nombre</th>
																	<th style="width:30px" class="text-center"> Cargo</th>
																	<th style="width:30px" class="text-center"> Datos</th>
																</tr>
								                           	</thead>
							                            	<tbody>
															<% _.each(asesor_acuerdo, function(user_agreement){ %>
																<tr>
																	<td class="text-left" >
																		<%- user_agreement.nombre_usuario_acuerdo %>
																	</td>
																	<td  class="text-center" >
																		<%- user_agreement.cargo_usuario_acuerdo %>
																	</td>
																	<td class="text-center" >
																		<%- user_agreement.correo_usuario_acuerdo %>
																	</td>
																</tr>
															<% }) %>
															</tbody>
									                    </table>
						                  			</div>
						                  		</div>
							                </div>
							                <!-- end Table user agreement -->
							                <div class="form-group">
							                	<label class="control-label col-md-1" for=""></label>
					                    		<div class="col-md-10 col-sm-2 col-xs-12" >
								                	<div class="table-responsive">
										                <table class="table table-striped jambo_table bulk_action">
															<thead>
																<tr>
																	<th colspan="100%" class="text-center">Detalle Compra</th>
																</tr>
																<tr>
																	<th style="width:47%">Servicio</th>
																	<th class="text-left">Valor unidad</th>
																	<th class="text-right">Valor empresario</th>
																</tr>
															</thead>
															<tbody>
																<tr>
																	<td class="text-left"><%- nombre_producto %></td>
																	<td class="text-left">$ <%- valor_total_compra%></td>
																	<td class="text-right"> $ 0 </td>
																</tr>
																<tr>
																	<th class="dark-text">Total</th>
																	<td>&nbsp;</td>
																	<td class="text-right">$ <%- valor_total_compra %></td>
																</tr>
															</tbody>
														</table>
													</div>	
												</div>	
											</div>
							                <div class="form-group">
												<div class="col-md-2 col-md-offset-4">
													<% if( codigo_estado == window._tp.getStateAgreement['confirm']) {  %>
									                      	<button type="button" class="btn btn-block btn-success data-filter btn-change"> Confirmar</button>
													<% } %>
												</div>
												<% if( codigo_estado == window._tp.getStateAgreement['confirm']) {  %>
													<div class="col-md-2">
												<% }else { %>
													<div class="col-md-2 col-md-offset-5">
												<% } %>	
													<a href="<%- window.Misc.urlFull(Route.route('transacciones.acuerdo.exportar', {'acuerdo': codigo_acuerdo_compra })) %>" class="btn btn-block btn-primary" target="_blank" ><i class="fa fa-download"></i> Generar PDF</a>
												</div>
											</div>

							            {!! Form::close() !!}
				                    </div>
				                </div> 
				                <div role="tabpanel" class="tab-pane fade" id="tab_agreement_disscusion" aria-labelledby="profile-tab">
									<div class="col-md-6 col-sm-6 col-xs-12">
										<div id="wrapper-sale-agreement-discussion" class="panel-content radius">
											<ul class="messages-discussion">
												{!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-discussion-sale-greement') ) !!}
						                            <a>
						                                <span>
						                                 <textarea name="texto_discucion" id="texto_discucion" placeholder="comenta sobre el acuerdo" cols="50" rows="2" class="comment-discussion-initial" required autofocus></textarea>
						                                </span>
						                                <span>
						                                 <button type="submit" class="btn btn-defaul btn-sm"> Comentar</button>
						                                </span>
						                            </a>
						                        {!! Form::close() !!} 
					                        </ul>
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
	</script>

	<script type="text/template" id="active-confirm-tpl">
		<p>¿Estas seguro de activar el producto?</p>
	</script>


@stop
