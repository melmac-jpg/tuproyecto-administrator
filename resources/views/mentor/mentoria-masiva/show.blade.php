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
			<div class="x_content">
				<div class="row">
					<div class="col-md-12 col-sm-12 col-xs-12 text-center well">
						<p>Crear sesiones</p>
						<button
							class="btn btn-success"
							id="crear-sesiones"
							{{-- href="{{ route('mentoria.masiva.lista') }}" --}}
							type="button">
							Crear
						</button>
					</div>
				</div>

				<div class="row">
					<div class="col-md-12 col-sm-12 col-xs-12">
					<div id="form-create-session" class="mx-auto"  style="width: 500px;">
						{{-- create-request-mentoring-tpl --}}
					</div>
				</div>
				</div>
			</div>
		</div>
	</div>

{{-- modal creacion de sesiones template --}}
<script type="text/template" id="create-request-mentoring-tpl">
	{!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-create-calendar-event') ) !!}
		<div class="row">
			<div class="col-md-12">
				<label for="codigo_tipo_evento">Tipo:</label>
				<select
					id="codigo_tipo_evento"
					name="codigo_tipo_evento"
					class="form-control"
					required
					data-placeholder="Tipo evento"
					placeholder="Elige un tipo evento"
					readonly>
					<option value="1"  selected>Sesión de mentoría</option>
				</select>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<label for="codigo_asesoria">Emprendimiento</label>
				<select
					class="form-control"
					class="validate"
					id="codigo_asesoria"
					name="codigo_asesoria"
					required
					>
					<option value="" selected> Selecciona </option>
					{{-- @foreach (App\Asesoria::getAdvisoryMentor(Auth::user()->identificacion_usuario) as $item)--}}
						<option value="1"> Emprendimiento 1 </option>
						<option value="1">  Emprendimiento 2</option>
						<option value="1">  Emprendimiento 3</option>

						{{-- @endforeach --}}
				</select>
			</div>
		</div>
		<div class="row">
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
		<div class="row">
			<div class="col-md-12">
				<label for="codigo_ciudad">Ciudad</label>
				<select
					class="form-control choice-select-autocomplete"
					data-ajax--url="{{ route('ciudades.index') }}"
					{{-- data-initial-value="<%- typeof(codigo_ciudad) !== 'undefined' ? codigo_ciudad : '' %>" --}}
					{{-- data-initial-value="2257" --}}
					data-placeholder="Seleccione..."
					id="codigo_ciudad"
					name="codigo_ciudad"
					placeholder="Seleccione..."
					required
					style="width: 100%"
					>
					<option value="" selected> Selecciona </option>

				</select>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<label for="codigo_tema_principal_evento">Tema Principal del Evento</label>
				<select
					class="browser-default choice-select-autocomplete change-choice"
					data-ajax--url="<%- window.Misc.urlFull( Route.route('calendario.evento.tema') ) %>"
					data-initial-value="<%- typeof(codigo_tema_principal_evento) !== 'undefined' ? codigo_tema_principal_evento : 0 %>"
					data-placeholder="Seleccione"
					id="codigo_tema_principal_evento"
					name="codigo_tema_principal_evento"
					placeholder="Seleccione"
					required
					>
				</select>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<label for="lugar_evento">Lugar</label>
				<input
					class="validate form-control"
					id="lugar_evento"
					name="lugar_evento"
					required
					type="text"
					value="<%- typeof lugar_evento !== 'undefined' ? lugar_evento : '' %>"
					>
			</div>
		</div>
		<div class="row can-readonly-field">
			<div class="col-md-12 tablet-12 columns input-field">
				<label for="nombre_evento">Título del evento</label>
				<input
					area-default="{{ trans('event.mentoring.name.event') }}"
					class="validate form-control"
					id="nombre_evento"
					name="nombre_evento"
					required
					type="text"
					value="<%- typeof nombre_evento !== 'undefined' ? nombre_evento : '' %>"
					>
			</div>
		</div>
		<div class="row can-readonly-field">
			<div class="col-md-12 small-12 columns input-field">
				<label>Descripción</label>
				<textarea
					area-default="{{ Lang::get('event.mentoring.description.event') }}"
					class="form-control"
					name="descripcion_evento"
					required
					rows="2"
					>
					{{-- class="materialize-textarea validate"> --}}
					<%- typeof descripcion_evento !== 'undefined' ? descripcion_evento : '' %>
				</textarea>
			</div>
		</div>
		<div class="row save-section">
			<div class="col-md-12 small-12 medium-3 columns">
				{{--  <p><% codigo_evento %></p>  --}}
				{{--  <input class="button small sky-blue btn-bold radius btn-clean-margin expand" value="<%- (_.isUndefined(typeof(codigo_evento)) || _.isNull(codigo_evento)) ? 'Crear': 'Editar' %>" type="submit">  --}}
				<input
					class="button small sky-blue btn-bold radius btn-clean-margin expand"
					{{-- class="form-control" --}}
					value="Crear"
					type="submit">
			</div>
		</div>
	{!! Form::close() !!}
</script>

@stop
