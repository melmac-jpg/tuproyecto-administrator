@extends('project.project')

@section('projects.content')
    {{-- ------------------ Project projects Templates JS -------------------- --}}
    {{-- template project projects aside filter --}}
    <script type="text/template" id="projects-list-tpl">
        <div class="col-md-12 col-sm-12 col-xs-12">
            <div class="x_panel">
                <div class="x_title">
                    <h2>Proyectos <small>Lista</small></h2>
                    <div class="clearfix"></div>
                </div>
                <div class="x_content">
					<div class="well">
						{!! Form::open(array('route' => null, 'id' => 'form-projects-filter', 'class' =>'')) !!}
						<div class="row">
							<div class="col-md-4 col-sm-12 col-xs-12 form-group">
								<label>Nombre</label>
								<input type="text" name="nombre_proyecto" id="nombre_proyecto" class="form-control">
							</div>

							<div class="col-md-4 col-sm-12 col-xs-12 form-group">
								<label>Etapa</label>
								<select name="codigo_etapa_proyecto" id="codigo_etapa_proyecto" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('entidad.etapa.index') }}" data-param="true" data-placeholder="Seleccione..."  placeholder="Seleccione..." style="width: 100%">
								</select>
							</div>

							<div class="col-md-4 col-sm-12 col-xs-12 form-group">
								<label>Categoría</label>
								<select name="codigo_categoria_proyecto" id="codigo_categoria_proyecto" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('entidad.industria.index') }}" data-param="true" data-placeholder="Seleccione..."  placeholder="Seleccione..." style="width: 100%">
								</select>
							</div>
						</div>
						<div class="row">
							<div class="col-md-6 col-sm-4 col-xs-12">
								<div class="x_panel">
									<div class="row">
										<div class="col-md-6 col-sm-4 col-xs-12 form-group has-feedback">
											<div class="control-group">
												<div class="controls">
													<label>Correo electrónico emprendedor</label>
													<div class="input-prepend input-group">
														<span class="add-on input-group-addon tp_input-group-addon" data-title="Buscador de usuarios" data-field="correo_electronico_emprendedor_filter_data"><i class="fa fa-search"></i></span>
														<input type="email" name="correo_electronico" id="correo_electronico_emprendedor_filter_data" class="form-control correo_electronico_user" data-name="nombre_emprendedor_filter_data"/>
													</div>
												</div>
											</div>
										</div>
										<div class="col-md-6 col-sm-7 col-xs-10">
											<label>Nombre emprendedor</label>
											<input type="text" name="nombre_emprendedor" id="nombre_emprendedor_filter_data" class="form-control" readonly>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="text-center">
							<button type="button" class="btn btn-primary btn-search"> Buscar</button>
							<button type="button" class="btn btn-default btn-clear"> Limpiar</button>
						</div>
						{!! Form::close() !!}
					</div>
					<br/>
                    <div class="table-responsive">
                        <table id="projects-list-search-table" class="table table-striped table-bordered" data-page-length="15">
                            <thead>
                            <tr class="headings">
                                <th class="column-title">Nombre</th>
                            </tr>
                            </thead>
                            <tbody >
                            <!-- Render view  -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </script>

	<script type="text/template" id="confirm-projects-tpl">
		<p>¿Estás seguro de <strong><%- action %></strong> la etapa <strong><%- project_name %></strong>?</p>
	</script>

	{{-- buttons acction --}}
	<script type="text/template" id="buttons-action-tpl">
		<div class="btn-group tp_btn-group">
			<button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
				<i class="fa fa-ellipsis-v"></i>
			</button>
			<ul class="dropdown-menu dropdown-menu-right" role="menu">
				<%  if(full.codigo_estado == window._tp.getState['inactive']) { %>
					<li><a href="#" class="btn-active success" data-action="activar" data-id="<%- full.id %>" data-name="<%- full.text %>" data-state="<%- full.codigo_estado %>"><i class="fa fa-power-off"></i> Activar</a>
					</li>
				<% }

				if(full.codigo_estado == window._tp.getState['active']) { %>
					<li><a href="#" class="btn-inactive danger" data-action="inactivar" data-id="<%- full.id %>" data-name="<%- full.text %>" data-state="<%- full.codigo_estado %>"><i class="fa fa-power-off"></i> Inactivar</a>
					</li>
				<% } %>
				<li>
					<a href="<%= window.Misc.urlFull(Route.route('entidad.edit', {etapa: full.id}) ) %>" title="Editar etapa"><i class="fa fa-pencil"></i> Editar
					</a>
				</li>
			</ul>
		</div>
	</script>
@stop
