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

			<div class="x_content well">
				<div class="row">
					<h2 class="mx-auto mb-4 mt-5" title="Desarrollo de sesiones masiva">
						<b>Desarrollo de sesiones</b>
					</h2>
				</div>
				<div class="row">
					<div class="col-md-12 col-sm-12 col-xs-12">
						<div id="form-development-session" class="mx-auto"  style="width: 500px;">
							<p  style="text-align: center;">Selecciona una sesión masiva</p>
							{{-- request-development-sessions-tpl --}}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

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
			<div class="col-md-12 input-field">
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
			<div class="col-md-12 small-12 input-field">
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

{{-- formulario para Desarrollo de sesiones template --}}
<script type="text/template" id="request-development-sessions-tpl">
	{!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-development-sessions') ) !!}
		<div class="row mt-3">
			<div class="col-md-12">
				<label for="codigo_tipo_evento">Descripción de la intervención</label>
				<textarea
					id="mentoring_description"
					name="mentoring_description"
					class="form-control"
					placeholder="Descripción..."
					></textarea>
			</div>
		</div>
		{{-- <div class="row mt-4">
			<div class="col-md-12">
				<label for="objetivo_mentoria">Nombre del Beneficio otorgado</label>
				<p
					class="form-control"
					id="objetivo_mentoria"
					name="objetivo_mentoria"
					readonly
					>
					NOmbre beneficnio qui
				</p>
			</div>
		</div> --}}
		<div class="row mt-4">
			<div class="col-md-12">
				<label for="mentoring-task-session">Acuerdos/Plan de acción</label>
				<input
					class="form-control"
					id="mentoring-task-session"
					name="mentoring-task-session"
					placeholder="Agrega un acuerdo aqui"
					style="width: 100%"
				/>
			</div>
			<div class="col-md-12">
				<ul id="mentoring-task-session-list">
				</ul>
			</div>
		</div>

		<div class="row mt-4">
			<div class="col-md-12"><label for="mentoring-tags-title">Informacion del emprendimiento</label></div>
			<div class="col-md-6">
				<input
					class="form-control"
					id="mentoring-tags-title"
					name="mentoring-tags-title"
					type="text"
					placeholder="Agrega un titulo aqui"
					value=""
					/>
			</div>
			<div class="col-md-6">
				<input
					class="form-control"
					id="mentoring-tags-value"
					name="mentoring-tags-value"
					type="number"
					max="100"
					placeholder="Agrega un valor aqui"
					value=""
					/>
			</div>
			<span class="col-md-12 ranges">Indique mínimo el número de empleados y ventas promedio mensuales para cada sesión.</span>
			<div class="col-md-12 hidden">
				<ul id="mentoring-tags-session-list">
				</ul>
			</div>
		</div>

		<div class="row mt-4">
			<div class="col-md-12">
				<label for="mentoring-objetive-general">Observaciones</label>
				<textarea
					class="form-control"
					id="mentoring-objetive-general"
					name="mentoring-objetive-general"
					placeholder="Agrega tus observaciones aquí..."
					rows="2"
					value=""
					></textarea>
			</div>
		</div>

		<div class="row  mt-4">
			<div class="col-md-12"><strong>Duración de la sesión</strong></div>
			<div class="col-md-6">
				<label for="mentoring-duration-hour-value">Horas</label>
				<input
					class="form-control"
					id="mentoring-duration-hour-value"
					max="99"
					min="0"
					name="mentoring-duration-hour-value"
					type="number"
					placeholder="Horas"
					value=""
				/>
			</div>
			<div class="col-md-6">
				<label for="mentoring-duration-minutes-value">Horas</label>
				<input
					class="form-control"
					id="mentoring-duration-minutes-value"
					max="99"
					min="0"
					name="mentoring-duration-minutes-value"
					type="number"
					placeholder="Minutos"
					value=""
				/>
			</div>
		</div>

		<div class="row mt-4">
			<div class="col-md-12 small-12 input-field">
				<label for="mentoring-phase">Fase del Proceso</label>
				<select
                    id="mentoring-phase"
                    class="form-control"
					name="mentoring-phase"
                    {{-- <%- finished || estado === window._tp.getState['closed'] || estado === window._tp.getState['pending_accept']  ? 'readonly' : null %> --}}
                    >
                    <option value=""> Selecciona</option>
                    <option value="promoción">Promoción</option>
                    <option
                        value="orientación">Orientación
                    </option>
                    <option
                        value="diagnóstico">Diagnóstico
                    </option>
                    <option
                        value="seguimiento">Seguimiento
                    </option>
                    <option
                        value="prestación de servicio">Prestación de servicio
                    </option>
                </select>
			</div>
		</div>
		<div class="row mt-4">
			<div class="col-md-12 small-12 input-field">
				<label for="mentoring-diagnosis">Diagnóstico</label>
				<select
                    id="mentoring-diagnosis"
                    class="form-control"
                    name="mentoring-diagnosis"
					disabled
                    {{-- <%- finished || estado === window._tp.getState['closed'] || estado === window._tp.getState['pending_accept']  ? 'readonly' : null %> --}}
                    >
					<option value="" selected>Selecciona</option>
                    <option
                        value="Contexto del emprendimiento">Contexto del emprendimiento
                    </option>
                    <option
                        value="Brechas identifica">Brechas identificadas
                    </option>
                    <option
                        value="Brechas priorizadas">Brechas priorizadas
                    </option>
                    <option
                        value="Aspectos adicionales">Aspectos adicionales
                    </option>
                </select>
			</div>
		</div>

		<div class="row mt-4">
			<div class="col-md-12">
				<label for="mentoring-recommends">¿Se recomienda para la siguiente etapa?</label>
				<select
					id="mentoring-recommends"
					class="form-control"
					name="mentoring-recommends"
					>
					<option value="" selectec> Selecciona</option>
					<option
						value="Finalizó y se propone siguiente etapa">Finalizó y se propone siguiente etapa
					</option>
					<option
						value="Finalizó, pero no continua">Finalizó, pero no continua
					</option>
					<option
						value="No finalizó">No finalizó
					</option>
					<option
						value="Redireccionado">Redireccionado
					</option>
					<option
						value="Otro">Otro
					</option>
					<option
						value="En acompañamiento">En acompañamiento
					</option>
				</select>
			</div>
		</div>
	
		<div class="row mt-4">
			<div class="col-md-12">
				<label for="mentorign-tracing">Seguimiento</label>
				<textarea
					id="mentoring-tracing"
					class="form-control"
					name="mentoring-tracing"
					maxlength="255"
					max="255"
					placeholder="Seguimiento..."
					></textarea>
			</div>
		</div>

		<div class="row mt-4">
			<div class="col-md-12">
				<label>Asignación de VOUCHER</label>
				<div
					style="
						background-color: #fff;
						height: 200px;
						overflow-y: scroll;"
					class="p-3"
					>
					<?php //listado de opciones para sugerir voucher, solo disponible para rutan
						$text =  [
									'01-IN-001 Consultoría en Transformación digital.',
									'02-IN-001 Ajuste y validación del modelo de negocio.',
									'02-IN-002 Asesoría en Identidad de marca.',
									'03-IN-001 Estructura de costos, presupuesto y fijación de precios.',
									'03-IN-002 Formalización empresarial y laboral.',
									'04-IN-001 Mapeo de capacidades, competencias y brechas del equipo emprendedor.',
									'04-IN-002 Desarrollo de habilidades propias del perfil del emprendedor.',
									'IN - Landing (1 puesto).',
									'IN - Landing (2 puestos).',
									'01-AC-001 Análisis de entorno competitivo para detectar oportunidades de mejora o desarrollo de nuevos productos.',
									'01-AC-002 Sofisticación de productos y servicios.',
									'02-AC-001 Afinación del modelo de negocio y preparación del pitch comercial.',
									'02-AC-002 Diseño y ejecución de estructura y estrategias comerciales.',
									'02-AC-003 Desarrollo de estrategias de mercadeo y marketing.',
									'02-AC-004 Análisis y validación para acceso a mercados internacionales.',
									'03-AC-001 Alistamiento financiero y tributario (Estado de resultados integral, Flujo de caja).',
									'03-AC-002 Consultoría jurídica y legal para temas de operación (contratos, políticas de TD, confidencialidad, regulaciones específicas)..',
									'03-AC-003 Alistamiento para la estructuración de rondas de inversión.',
									'03-AC-004 Proyecciones financieras (Definición de mega y KPIs).',
									'04-AC-001 Desarrollo de habilidades gerenciales/liderazgo para afrontar el crecimiento exponencial.',
									'04-AC-002 Consultoría para la definición de gobierno corporativo.',
									'02-CN-001 Gestión comercial para acceso a nuevos mercados (softlanding e internacionalización).',
									'03-CN-001 Proyecciones financieras (Definición de mega y KPIs).',
									'04-CN-001 Direccionamiento estratégico y operativo de las empresas.',
									'04-CN-002 Consultoría en definición y desarrollo de modelos de acuerdos societarios y juntas directivas.',
									'Potencializador AP.',
									'POT - Landing (1 puesto).',
									'POT - Landing (2 puestos).',
									'Softlanding.',
									'UDEMY - 200 LicenciasCursos.',
									'ADDECO - 10% servicios de transformación, auditorias y estrategias.',
									'ADDECO - 20% servicios outsourcing.',
									'HUBSPOT - Precio especial en plataforma.',
									'HUBSPOT - Bono de USD 500 en google adds.',
									'ELEMPLEO - 3 publicaciones gratuitas.',
									'ELEMPLEO - 60 descargas de CV.',
									'ELEMPLEO - 16% en planes limintados e ilimitados.',
									'DEEL - 10% contrataciones de talento.',
									"WHALE y JAGUAR - 1 mes gratis de membresía.",
									'PEAKU - Paga 2 y lleva 4 en mensualidades.',
									'PEAKU - 50% en plan completo.',
									'PEAKU - 1 mes gratis en plan payroll remoto.',
									'PMI - curso de kickoff en conceptos básicos.',
									'PMI - curso de disciplined agile básico.',
									'ALEGRA - 35% por 1 año en planes completos y solo facturación.',
									'EXPERIS - 2% busqueda de talento TI.',
									'EXPERIS - acompañamiento en viabilidades salariales.',
									'EXPERIS - acompañamiento en conocimiento en mercadeo TI.',
									'ZEMSANIA - 5% subcontratación recursos humano de tecnología.',
									'ZEMSANIA - 10% hunting en recursos humano de tecnología.',
									'INFOTREE - 15% procesos permanent y placement.',
									'MATH - 20% calculos actuariales.',
									'PACIFICA - 15% contrataciones y garantía extendida hasta 6 meses.',
									'NILO - Nómina electronica 1 año gratis (10 empleados).',
									'NILO - 20% planes de nómina.',
									'NILO - 20% planes de facturación electrónica y tiendas virtuales.',
									'ORACLE - USD 2500 créditos para uso de la nube (referidos RutaN).',
									'ORACLE - 70% por 2 años en programa de Startups.',
									'ORACLE - sesiones de entrenamiento.',
									"MR.CLARK - 20% servicios básicos para PCs y portatiles.",
									'MR.CLARK - 20% servicios de infraestructura.',
									'SURA - asesoría y diagnóstico empresarial gratuito e ilimitado.',
									'Amazon Web Services.',
								];
					?>
					<fieldset
						style="border: none;"
						{{-- <%- finished || estado === window._tp.getState['closed'] || estado === window._tp.getState['pending_accept'] ? 'disabled' : null %> --}}
						>
						@foreach ($text as $item)
							<div class="checkbox">
								<label style="font-size: 13px;" for="checkbox{{ $loop->index }}">
									<input
										id="checkbox{{ $loop->index }}"
										name="checkbox{{ $loop->index }}"
										type="checkbox"
										value="{{ $item }}"
										{{-- <%- assigvoucher.checkbox{{ $loop->index }} === '{{ $item }}' ? 'checked' : '' %> --}}
										>
										{{ $item }}
								</label>
							</div>
						@endforeach
					</fieldset>
				</div>
			</div>
		</div>
		<div class="row my-3">
			<div class="small-12 col-md-6">
				<button class="btn btn-danger form-control" type="reset">Limpiar</button>
			</div>
			<div class="small-12 col-md-6">
				<button class="btn btn-success form-control" type="submit">Crear</button>
			</div>
		</div>
	{!! Form::close() !!}
</script>

{{-- modal confirms messages templates --}}
<script type="text/template" id="confirm-create-sessions-tpl">
	<div>¿Estás seguro de <strong>crear <%- count_asesorias %></strong> sesión/sesiones?</div>
</script>

{{-- modal cargar datos Desarrollo de sesiones --}}
<script type="text/template" id="confirm-development-sessions-tpl">
	<div>¿Estás seguro de <strong>cargar estos datos para el desarrollo de  <%- count_asesorias %></strong> sesiones?</div>
</script>

@stop
