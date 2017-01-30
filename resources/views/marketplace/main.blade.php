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
	                		<ul class="nav navbar-right panel_toolbox">
		                      	<li>
		                      	<a href="<%= window.Misc.urlFull(Route.route('markeplace.index'))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
		                      	</li>
		                    </ul>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<div id="content-marketplace">
                  			<div class="table-responsive">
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
										            @foreach( App\Models\Core\Estado::getStatelist() as $value)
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
	                            <table id="products-search-table" class="table table-striped table-bordered dt-responsive nowrap" cellspacing="0" width="100%" data-page-length="15">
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
	                            <!-- end user products -->
                  			</div>
                  		</div>
	                </div>
	           </div>
        	</div>
    	</div>            
	</script>

@stop
