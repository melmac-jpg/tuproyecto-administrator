@extends('reports.management.management')

@section('content')
	{{-- template management report aside filter --}}
	<script type="text/template" id="management-list-tpl">
   		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Productos</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	<div id="content-management">
						  	
                            <!-- start management -->
              				<div class="table-responsive">
	                            <table id="management-search-table" class="table table-striped table-bordered" data-page-length="15">
	                                <thead>
		                                <tr>
				                            <th>Nombre</th>
				                            <th>Fecha</th>
				                            <th>Tamaño</th>
				                            <th>Descargar</th>
		                                </tr>
	                                </thead>
									<tbody >
										<!-- Render view  -->
									</tbody>
	                            </table>
	                        </div>
                            <!-- end user management -->
                  		</div>
	                </div>
	           </div>
        	</div>
    	</div>
	</script>
@stop