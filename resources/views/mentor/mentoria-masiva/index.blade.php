{{-- views/mentor/index.blade.php --}}
@extends('mentor.mentor')

@section('mentor.content')
	<div class="col-xs-12" id="mentoria-masiva">
		<div class="x_panel">
			<div class="x_title">
				<h2>Mentoría masiva<small>Lista</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content ">
				<h4>Selecciona mentor</h4>
				<div id="users-search-toggle" class="well">
					{!! Form::open(array('route' => null, 'id' => 'form-user', 'class' => 'form-horizontal', 'data-parsley-validate' =>'')) !!}
					<div class="row">
						<div class="col-lg-8 col-lg-offset-2 col-md-12 col-sm-12 col-xs-12">
							<div class="col-md-4 col-sm-4 col-xs-12 form-group has-feedback">
								<div class="control-group">
									<div class="controls">
										<label>Correo electrónico mentor</label>
										<div class="input-prepend input-group">
											<span
												class="add-on input-group-addon tp_input-group-addon"
												data-title="Buscador de usuarios"
												data-field="correo_electronico_mentor_filter_data">
												<i class="fa fa-search"></i>
											</span>
											<input
												type="email"
												name="correo_electronico"
												id="correo_electronico_mentor_filter_data"
												class="form-control correo_electronico_user"
												data-name="nombre_mentor_filter_data"
												data-role="mentor"
											/>
										</div>
									</div>
								</div>
							</div>
							<div class="col-md-3 col-sm-3 col-xs-12">
								<label>Nombre mentor</label>
								<input
									type="text"
									name="nombre_mentor"
									id="nombre_mentor_filter_data"
									class="form-control" readonly
								/>
							</div>
							<div class="col-md-4 col-sm-4 col-xs-10">
								<label>Tema</label>
								<select
									name="codigo_tipo_asesoria"
									id="codigo_tipo_asesoria"
									class="form-control"
									required>
									<option value="">Seleccione...</option>
									@foreach ($mentorThemes as $type)
										<option value="{{ $type->codigo_tipo_asesoria }}">{{ $type->nombre_tipo_asesoria }}</option>
									@endforeach
								</select>
							</div>
							<div class="col-md-1 col-sm-1 col-xs-2 tp_align-btn">
								<button
									type="submit"
									class="btn btn-success btn-sm"
									data-field="correo_electronico_filter_data"
									title="Agregar usuario"><i class="fa fa-plus"></i>
								</button>
							</div>
						</div>
					</div>
					{!! Form::close() !!}
				</div>
			</div>
			<div class="x_content">
				<div id="mentor-filter-content" class="well">
					{!! Form::open(array('route' => null,'id' => 'mentor-filter', 'class' =>'form-horizontal')) !!}
						<div class="row">
							<div class="col-md-6 col-sm-4 col-xs-12  col-lg-offset-3">
								<div class="x_panel">
									<div class="row">
										<div class="col-md-6 col-sm-4 col-xs-12 form-group has-feedback">
											<div class="control-group">
												<div class="controls">
													<label>Correo electrónico mentor</label>
													<div class="input-prepend input-group">
														<span
															class="add-on input-group-addon tp_input-group-addon"
															data-title="Buscador de usuarios"
															data-field="correo_electronico_mentor_filter_data">
															<i class="fa fa-search"></i>
														</span>
														<input
															type="email"
															name="correo_electronico"
															id="correo_electronico_mentor_filter_data"
															class="form-control correo_electronico_user"
															data-name="nombre_mentor_filter_data"
															data-role="mentor"
														/>
													</div>
												</div>
											</div>
										</div>
										<div class="col-md-6 col-sm-7 col-xs-10">
											<label>Nombre mentor</label>
											<input
												type="text"
												name="nombre_mentor"
												id="nombre_mentor_filter_data"
												class="form-control"
												readonly
											/>
										</div>
									</div>
								</div>
							</div>
						</div>

						<br>
						<div class="text-center">
							<button type="button" class="btn btn-primary btn-search"> Buscar</button>
							<button type="button" class="btn btn-default btn-clear"> Limpiar</button>
						</div>
					{!! Form::close() !!}
				</div>
				<br/>
				{{-- Lista de proyectos para procesos de mentoria --}}
				<div class="table-responsive">
					<table id="projects-list-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title">Número de documento</th>
							<th class="column-title">Nombre</th>
							<th class="column-title">Creador</th>
							<th class="column-title">Etapa</th>
							<th class="column-title">Categoría</th>
							<th class="column-title"></th>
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


	{{-- buttons acction --}}
	<script type="text/template" id="buttons-action-tpl">
		<div class="btn-group tp_btn-group">
				<input
					type="checkbox"
					class="form-control"
				/>
		</div>
	</script>

	{{-- buttons templateButtonsRemoveOrganizer --}}
	<script type="text/template" id="button-StateMentoring-tpl">
		<% if(full.codigo_estado == 9 || full.codigo_estado == 16 ){ %>
		<button class="btn btn-info btn-sm ActivateMentoring" value="<%- full.codigo_asesoria %>">Activar mentoría</button>
		<% } %>
		
		<!--button class="btn btn-danger btn-sm RemoveOrganizer" value="<%- full.id %>">Desactivar mentoría</!--button>-->

	</script>

	{{-- confirms messages templates --}}
	<script type="text/template" id="confirm-content-confirm-activate-mentoring-tpl">
		<div>¿Estás seguro de <strong><%- action %></strong> la mentoría <strong><%- article_name %></strong>?</div>
		<!--<div>¿Estás seguro de <strong>activar la mentoría </strong>?</div>-->
	</script>

	{{-- Template section option channel users --}}
	<script type="text/template" id="form-users-modal-tpl">
		<div class="row">
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Correo electrónico</label>
				<input type="text" name="correo_electronico_datatable" id="correo_electronico_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Nombre</label>
				<input type="text" name="nombre_usuario_datatable" id="nombre_usuario_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Nickname</label>
				<input type="text" name="nickname_usuario_datatable" id="nickname_usuario_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Identificación usuario</label>
				<input type="number" name="cedula_usuario_datatable" id="cedula_usuario_datatable" class="form-control">
			</div>
			<div class="col-md-3 col-sm-6 col-xs-12">
				<label>Ciudad</label>
				<select name="codigo_ciudad_datatable" id="codigo_ciudad_datatable" class="form-control choice-select-autocomplete" data-ajax--url="<%- window.Misc.urlFull(Route.route('ciudades.index'))%>" data-placeholder="Selecciona una ciudad" placeholder="Selecciona una ciudad"  style="width: 100%">
				</select>
			</div>
		</div>
		<br>
		<div class="text-center">
			<button type="button" class="btn btn-primary btn-search-user"> Buscar</button>
			<button type="button" class="btn btn-default btn-clear-user"> Limpiar</button>
		</div>
		<br>
		<div class="table-responsive">
			<table id="user-list-search-table" class="table table-striped table-bordered" data-page-length="15">
				<thead>
					<tr class="headings">
						<th class="column-title">Nombre</th>
						<th class="column-title">Nick Name</th>
						<th class="column-title">Correo</th>
						<th class="column-title">Ciudad</th>
					</tr>
				</thead>
				<tbody >
				<!-- Render view  -->
				</tbody>
			</table>
		</div>
	</script>
@stop
