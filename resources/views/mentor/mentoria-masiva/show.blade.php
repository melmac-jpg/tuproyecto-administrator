{{-- views/mentor/index.blade.php --}}
@extends('mentor.mentor')

@section('mentor.content')
	<div class="col-xs-12" id="mentoria-masiva-show">
		<div class="x_panel">
			<div class="x_title">
				<h2>Mentorías masivas<small>vista única</small></h2>
			<div class="clearfix"></div>
			</div>

			<div class="x_content">
				<br/>
				<h4><b>Mentor:</b> {{ $mentor }}</h4>
				<input type="hidden" id="mentoria_masiva" value="{{ $codigo_mentoria_masiva }}">
				<input type="hidden" id="count_asesorias" value="{{ $count_asesorias }}">
				{{-- Lista de proyectos para procesos de mentoria --}}
				<div class="table-responsive">
					<table id="mentoria-masiva-show-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title"># mentoría</th>
							<th class="column-title">Entidad</th>
							<th class="column-title">Usuario</th>
							<th class="column-title">Correo Usuario</th>
							<th class="column-title">Fecha mentoría</th>
						</tr>
						</thead>
						<tbody >
						<!-- Render view  -->
						</tbody>
					</table>
				</div>
				<br/>

			</div>
			<div class="x_content well">
				<div class="row">
					<h2 class="mx-auto mb-4 mt-5" title="Crear evento de mentoría"><b>Crear sesión masiva</b></h2>
				</div>
				<div class="row">
					<div class="col-md-12 col-sm-12 col-xs-12">
						<div id="form-create-session" class="mx-auto"  style="width: 500px;">
						{{-- create-request-mentoring-tpl --}}
					</div>
				</div>
				</div>
			</div>

			<div class="x_content">
				{{-- Lista de sesiones masivas --}}
				<br/>
				<h4>Listado de sesiones masivas</h4>
				<div class="table-responsive">
					<table id="sesion-masiva-tabla" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title"># sesión masiva</th>
							<th class="column-title">Fecha creación sesión masiva</th>
						</tr>
						</thead>
						<tbody >
						<!-- Render view  -->
						</tbody>
					</table>
				</div>
				<br/>
			</div>
			<div class="x_content">
				{{-- Lista de sesiones masivas --}}
				<br/>
				<h4><strong>Sesión seleccionada:</strong></h4>
				<div class="table-responsive">
					<table id="sesion-unica-tabla" class="table table-striped table-bordered" data-page-length="15">
						<thead>
						<tr class="headings">
							<th class="column-title"># sesión masiva</th>
							<th class="column-title"># sesión</th>
							<th class="column-title">Entidad</th>
							<th class="column-title">Usuario</th>
							<th class="column-title">Correo</th>
							<th class="column-title">Fecha sesión</th>
							<th class="column-title">Descripción de la intervención</th>
							<th class="column-title">Nombre del Beneficio Otorgado</th>
							<th class="column-title">Acuerdos/Plan de acción</th>
							{{-- <th class="column-title">Informacion del emprendimiento</th>
							<th class="column-title">Observaciones</th>
							<th class="column-title">Duración de la sesión</th>
							<th class="column-title">Fases del Proceso</th>
							<th class="column-title">¿Se recomienda para la siguiente etapa?</th>
							<th class="column-title">Seguimiento</th>
							<th class="column-title">Asignaciónde VOUCHER</th> --}}
						</tr>
						</thead>
						<tbody >
						<!-- Render view  -->
						</tbody>
					</table>
				</div>
				<br/>
			</div>

			<div class="x_content">
				{{-- Content excel documents --}}
				<div class="row">
					<div class="small-12 col-md-12 columns">
						<div class="panel-info with-title">
							<div id="excel-documents-container" class="editable-item">
								<input type="hidden" id="codigo_usuario" value="{{ \Auth::user()->codigo_usuario }}">
								<section id="wrap-documents" class="">
									{{-- Render  Documents --}}
								</section>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

{{-- formulario carga excel template --}}
<script type="text/template" id="edit-excel-document-form-tpl">

	{!! Form::open(array('data-abide' => '', 'id' => 'form-edit-excel-documents')) !!}
		<div class="row">
			<div
				class="col-xs-12 col-sm-4 col-md-12  text-center"
				style=""
			>
				<h4>Archivos adjuntos</h4>
			
				<p class="">
					En esta sección debes adjuntar el excel para el Desarrollo de la Sesión seleccionada.
				</p>
		
			</div>
		</div>
		<input type="hidden" id="codigo_mentoria_masiva" name="codigo_mentoria_masiva" value="{{ $codigo_mentoria_masiva }}">
		<div class="row">
			<div class="col-xs-12 col-sm-4 col-md-12 columns">
				<div id="fnuploader-attach-file" class="uploader-attachments"></div>
			</div>
		</div>
		
			<div
				class="row save-section"
				style="justify-content: center;margin-top: 5px;"
			>
				<div class="">
					{!! Form::submit('Cargar archivos', array('class' => 'btn btn-success btn-block sky-blue btn-shadow radius')) !!}
				</div>
			</div>
	
	{!! Form::close() !!}

</script>

{{-- Template attachments file uploader --}}
<script type="text/template" id="qq-attachments-template">

	<div class="qq-uploader-selector qq-uploader qq-uploader-attachments" qq-drop-area-text="Documentos">
		<div
			class="row"
			style="justify-content: center;"
		>
			<div class="clases borradas">
				<div id="button-upload" class="qq-upload-button-selector qq-upload-btn-file btn btn-success btn-block">
					<div>Selecciona tu archivo</div>
				</div>
			</div>
		</div>
		<div id="bar-progress" class="qq-total-progress-bar-container-selector qq-total-progress-bar-container">
			<div role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" class="qq-total-progress-bar-selector qq-progress-bar qq-total-progress-bar"></div>
		</div>
		<div class="qq-upload-drop-area-selector qq-upload-drop-area" qq-hide-dropzone>
			<span class="qq-upload-drop-area-text-selector"></span>
		</div>
		<span class="qq-drop-processing-selector qq-drop-processing">
			<span>Processing dropped files...</span>
			<span class="qq-drop-processing-spinner-selector qq-drop-processing-spinner"></span>
		</span>
		<div class="content-list-attachments scroll-general-v">
			<ul
				class="qq-upload-list-selector qq-upload-list-attachments"
				aria-live="polite"
				aria-relevant="additions removals"
				style="list-style: none;padding: 0;"
			>
				<li
					style="padding: 5px;
							border-style: dotted;
							border-width: 1px;"
				>
					<div class="qq-progress-bar-container-selector">
						<div
							role="progressbar"
							aria-valuenow="0"
							aria-valuemin="0"
							aria-valuemax="100"
							class="qq-progress-bar-selector qq-progress-bar"
						>
						</div>
					</div>
					<div class="row">
						<div class="col-md-6 columns">
							<span class="qq-upload-spinner-selector qq-upload-spinner-circle"></span>
							<img class="qq-thumbnail-selector" qq-max-size="50" qq-server-scale>
							<a class="preview-link" target="_blank">
								<span class="qq-upload-file-selector qq-upload-file"></span>
							</a>
							<span class="qq-upload-size-selector qq-upload-size"></span>

							<span class="qq-edit-filename-icon-selector qq-edit-filename-icon" aria-label="Edit filename"></span>
							<input class="qq-edit-filename-selector qq-edit-filename" tabindex="0" type="text">
							<button class="qq-btn qq-upload-cancel-selector qq-upload-cancel">Cancelar</button>
							<button class="qq-btn qq-upload-retry-selector qq-upload-retry">Procesar de nuevo</button>
							<button id="clean-upload" class="qq-btn qq-upload-delete-selector qq-upload-delete">Borrar</button>
							<span role="status" class="qq-upload-status-text-selector qq-upload-status-text"></span>
						</div>
						<div class="col-md-6 columns">
							<div
								class="row"
								style="font-size: 10px;"
							>
								<div class="col-xs-12  col-sm-4 col-md-6">
									<label class="label-codigo-documento dark-text" for="codigo_documento">
										Tipo de documento
									</label>
									<select
										class="browser-default valid form-control parsley-success"
										data-placeholder="Tipo"
										disabled
										id="codigo_documento"
										name="codigo_documento"
										placeholder="Tipo"
										required
										>
										{{-- @foreach( App\Models\Param\Documento::getDocuments('entity') as $document) --}}
											<option
												value="17">
												Excel carga de datos
											</option>
										{{-- @endforeach --}}
									</select>
								</div>
								<div class="col-xs-12  col-sm-4 col-md-6">
									<label class="label-codigo_privacidad dark-text" for="codigo_privacidad_contenido">
										Privacidad
									</label>
									<select
										class="browser-default valid form-control parsley-success"
										data-placeholder="Privacidad"
										disabled
										id="codigo_privacidad_contenido"
										name="codigo_privacidad_contenido"
										placeholder="Privacidad"
										required
										>
										{{-- @foreach( App\Models\Core\PrivacidadContenido::getPrivacyContent() as $item) --}}
											<option
												value="1">
												Solo yo
											</option>
										{{-- @endforeach --}}
									</select>
								</div>
							</div>
						</div>
					</div>
				</li>
			</ul>
		</div>
	</div>
</script>

{{-- formulario para creacion de sesiones template --}}
<script type="text/template" id="create-request-mentoring-tpl">
	{!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-create-calendar-event') ) !!}
		<div class="row mt-3">
			<div class="col-md-12">
				<label for="codigo_tipo_evento">Tipo:</label>
				<select
					id="codigo_tipo_evento"
					name="codigo_tipo_evento"
					class="form-control"
					required
					placeholder="Elige un tipo evento"
					readonly>
					<option value="1"  selected>Sesión de mentoría</option>
				</select>
			</div>
		</div>
		{{-- <div class="row mt-3">
			<div class="col-md-12">
				<label for="codigo_asesoria">Emprendimientos</label>
				<select
					class="form-control"
					id="codigo_asesoria"
					name="codigo_asesoria"
					required
					>
					<option value="" selected> Selecciona </option>
						<option value="1"> Emprendimiento 1 </option>
						<option value="1">  Emprendimiento 2</option>
						<option value="1">  Emprendimiento 3</option>
				</select>
			</div>
		</div> --}}
		<div class="row mt-3">
			<div class="col-md-6">
				<label for="start-event">Fecha Inicio</label>
				<input
					class="form-control datetimepicker_start_event"
					id="start-event"
					name="fecha_inicio"
					required
					type="text"
					value="">
			</div>
			<div class="col-md-6">
				<label for="end-event">Fecha Fin</label>
				<input
					class="form-control datetimepicker_end_event"
					id="end-event"
					name="fecha_fin"
					required
					type="text"
					value=""
					>
			</div>
		</div>
		<div class="row mt-3">
			<div class="col-md-12">
				<label for="codigo_ciudad">Ciudad</label>
				<select
					class="form-control"
					id="codigo_ciudad"
					name="codigo_ciudad"
					placeholder="Seleccione..."
					required
					style="width: 100%"
					readonly>
					<option value="2259" selected>Medellín - Antioquia - COL</option>
				</select>
			</div>
		</div>
		<div class="row mt-3">
			<div class="col-md-12">
				<label for="codigo_tema_principal_evento">Nombre del Beneficio Otorgado</label>
				<select
					class="form-control choice-select-autocomplete"
					data-ajax--url="{{ route('mentorias.gettemassesionlist') }}"
					data-placeholder="Seleccione..."
					id="codigo_tema_principal_evento"
					name="codigo_tema_principal_evento"
					placeholder="Seleccione"
					required
					>
				</select>
			</div>
		</div>
		<div class="row mt-3">
			<div class="col-md-12">
				<label for="lugar_evento">Link o lugar de reunión</label>
				<input
					class="form-control"
					id="lugar_evento"
					name="lugar_evento"
					required
					type="text"
					value="<%- typeof lugar_evento !== 'undefined' ? lugar_evento : '' %>"
					>
			</div>
		</div>
		<div class="row mt-3">
			<div class="col-md-12 tablet-12 columns input-field">
				<label for="nombre_evento">Título del evento</label>
				<input
					area-default="{{ trans('event.mentoring.name.event') }}"
					class="form-control"
					id="nombre_evento"
					name="nombre_evento"
					required
					type="text"
					value="<%- typeof nombre_evento !== 'undefined' ? nombre_evento : '' %>"
					>
			</div>
		</div>
		<div class="row mt-3">
			<div class="col-md-12 small-12 columns input-field">
				<label>Descripción de la sesión</label>
				<textarea
					area-default="{{ Lang::get('tuproyecto.mentoring.event.description') }}"
					class="form-control"
					name="descripcion_evento"
					rows="2"
					value=""></textarea>
			</div>
		</div>
		<div class="row my-3">
			<div class="small-12 col-md-6">
				<button
					class="btn btn-danger form-control"
					type="reset">
					Limpiar
				</button>
			</div>
			<div class="small-12 col-md-6">
				<button
					class="btn btn-success form-control"
					type="submit">
					Crear
				</button>
			</div>
		</div>
	{!! Form::close() !!}
</script>

{{-- modal confirms messages templates --}}
<script type="text/template" id="confirm-create-sessions-tpl">
	<div>¿Estás seguro de <strong>crear <%- count_asesorias %></strong> sesión/sesiones?</div>
</script>

@stop
