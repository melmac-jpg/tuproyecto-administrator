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

		</div>
	</div>


@stop
