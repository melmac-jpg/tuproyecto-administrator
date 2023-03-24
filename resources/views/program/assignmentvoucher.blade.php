@extends('program.program')

@section('program.content')
	{{-- ------------------ Program Templates JS -------------------- --}}

    <div class="col-xs-12" id="convocatoria-asignacion-voucher">
		<div class="x_panel">
			<div class="x_title">
				<h2>Asignación de voucher</h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content ">
				{{-- <h5>Selecciona mentor</h5> --}}
				<div id="users-search-toggle" class="well">
					{!! Form::open(array('route' => null, 'id' => 'form-assignment-voucher', 'class' => 'form-horizontal', 'data-parsley-validate' =>'')) !!}
					<div class="row">
						<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
							<div class="table-responsive">
                                <table class="table table-striped jambo_table bulk_action" id="assignmentvoucher-list-table">
                                    <thead>
                                        <tr>
                                            <th colspan="2" class="text-center">Asignación de Vouchers</th>
                                        </tr>
                                        <tr>
                                            <th class="text-center">Seleccionar</th>
                                            <th class="text-center">Categoria</th>
                                        </tr>
                                    </thead>
                                    {{-- @include('public.noresults', ['message' => 'No hay Categorias']) --}}
                                    <tbody >
                                        <!-- Render view  -->
                                    </tbody>
                                </table>
                                <!-- end Categories Product -->
                              </div>
						</div>
					</div>

					<div class="form-group">
						<div class="col-md-2 col-md-offset-5">
							  <button type="submit" class="btn btn-block btn-success data-filter">Guardar</button>
						</div>
					</div>
					{!! Form::close() !!}
				</div>
			</div>

			<div class="x_content">
				<div class="well">
					<br/>
					{{-- Lista de proyectos para procesos de mentoria --}}
					<div class="table-responsive">
						<table id="assignment-list-table" class="table table-striped table-bordered" data-page-length="15">
							<thead>
							<tr class="headings">
								<th class="column-title"># Mentoria</th>
								<th class="column-title">Fase</th>
								<th class="column-title">Mentor</th>
								<th class="column-title">Estado</th>
								<th class="column-title"></th>
							</tr>
							</thead>
							<tbody >
							<!-- Render view  -->
							</tbody>
						</table>
					</div>
				</div>
				<br/>

			</div>
		</div>
	</div>

{{-- buttons acction --}}
<script type="text/template" id="buttons-action-tpl">
	<div class="btn-group tp_btn-group">
		<input
			{{-- class="form-control checkbox_select_entity" --}}
			type="checkbox"
			id="<%- row.row %>"
			value="<%- full.codigo_categoria_producto %>"
			name="codigo_categoria_producto"
			<%- !_.isNull(full.categoria_producto) ? 'checked="true"' : '' %>
		/><%- !_.isNull(full.categoria_producto) %>
	</div>
</script>
@stop
