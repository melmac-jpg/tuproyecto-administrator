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
			<div class="x_content ">
				<div class="col-md-12 col-sm-12 col-xs-12 text-center well">
					<p>Crear sesiones</p>
					<a
						class="btn btn-success"
						id="crear-sesiones"
						{{-- href="{{ route('mentoria.masiva.lista') }}" --}}
						type="button">
						Crear
					</a>
				</div>
			</div>
		</div>
	</div>

{{-- modal creacion de sesiones template --}}
<script type="text/template" id="create-request-mentoring-tpl">
	{!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-create-calendar-event') ) !!}
		<div class="row">
			<div class="col-md-12">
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
				<label>Tipo:</label>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<select
					id="codigo_asesoria"
					name="codigo_asesoria"
					class="form-control"
					required
					class="validate">
					<option value="" selected> Selecciona </option>
					{{-- @foreach (App\Asesoria::getAdvisoryMentor(Auth::user()->identificacion_usuario) as $item)
						<option value={{ $item->codigo_asesoria }}> {{ $item->nombre_emprendimiento }} </option>
					@endforeach --}}
				</select>
				<label> Emprendimiento</label>
			</div>
		</div>
		<div class="row">
			<div class="col-md-6">
				<label for="start-event">Fecha Inicio</label>
				<input
					type="text"
					name="fecha_inicio"
					id="start-event"
					value="<%- typeof start !== 'undefined' ? start : '' %>"
					class="form-control"
					required>
			</div>
			<div class="col-md-6">
				<label for="end-event">Fecha Fin</label>
				<input
					type="text"
					name="fecha_fin"
					id="end-event"
					value="<%- typeof end !== 'undefined' ? end : ''%>"
					class="form-control"
					required>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<select
					name="codigo_ciudad"
					id="codigo_ciudad"
					class="browser-default choice-select-autocomplete change-choice"
					data-ajax--url="<%- window.Misc.urlFull( Route.route('ciudades.index') ) %>"
					data-initial-value="<%- typeof(codigo_ciudad) !== 'undefined' ? codigo_ciudad : '' %>"
					data-placeholder="Seleccione"
					placeholder="Seleccione"
					required>
				</select>
				<label for="codigo_ciudad">Ciudad</label>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<select
					name="codigo_tema_principal_evento"
					id="codigo_tema_principal_evento"
					class="browser-default choice-select-autocomplete change-choice"
					data-ajax--url="<%- window.Misc.urlFull( Route.route('calendario.evento.tema') ) %>"
					data-initial-value="<%- typeof(codigo_tema_principal_evento) !== 'undefined' ? codigo_tema_principal_evento : 0 %>"
					data-placeholder="Seleccione"
					placeholder="Seleccione"
					required>
				</select>
				<label for="codigo_tema_principal_evento">Tema Principal del Evento</label>
			</div>
		</div>
		<div class="row">
			<div class="col-md-12">
				<label for="lugar_evento">Lugar</label>
				<input
					type="text"
					name="lugar_evento"
					id="lugar_evento"
					value="<%- typeof lugar_evento !== 'undefined' ? lugar_evento : '' %>"
					required
					class="validate form-control">
			</div>
		</div>
		<div class="row can-readonly-field">
			<div class="col-md-12 tablet-12 columns input-field">
				<label for="nombre_evento">Título del evento</label>
				<input
					type="text"
					name="nombre_evento"
					id="nombre_evento"
					area-default="{{ trans('event.mentoring.name.event') }}"
					value="<%- typeof nombre_evento !== 'undefined' ? nombre_evento : '' %>"
					required
					class="validate form-control">
			</div>
		</div>
		<div class="row can-readonly-field">
			<div class="col-md-12 small-12 columns input-field">
				<label>Descripción</label>
				<textarea
					name="descripcion_evento"
					area-default="{{ Lang::get('event.mentoring.description.event') }}"
					rows="2"
					required
					class="form-control">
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
