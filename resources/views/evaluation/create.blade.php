@extends('evaluation.evaluation')

@section('evaluation.content')

    {{-- views/form/create-edit.blade.php --}}
    {{-- detail evaluation --}}
    <script type="text/template" id="evaluation-create-tpl">
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content content-x">
				<div class="x_title">
					<h2>Crear Evaluación</h2>
					<ul class="nav navbar-right panel_toolbox">
						<li>
							<a href="{{route('formulario.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
						</li>
					</ul>
					<div class="clearfix"></div>
				</div>
                <div id="crearEvaluacionFormulario" class="tab-content">
					<div role="tabpanel" class="tab-pane fade active in" id="tab_form-questions" aria-labelledby="form-questions-tab">
						<!-- start general form -->
            {!! Form::open(array('route' => null, 'id' => 'form-evaluation', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
						<div class="well">
							<div class="row">
								<div class="col-md-4 col-sm-4 col-xs-12">
									<label>Nombre <span class="required">*</span></label>
									<input type="text" name="nombre_evaluacion_emprendimiento" id="nombre_evaluacion_emprendimiento" class="form-control" required>
								</div>
                <div class="col-md-4 col-sm-4 col-xs-12">
									<label>Fecha <span class="required">*</span></label>
									<input type="date" name="fecha_evaluacion_emprendimiento" id="fecha_evaluacion_emprendimiento" class="form-control" required>
								</div>
                <div class="col-md-4 col-sm-4 col-xs-12">
									<label>Hora <span class="required">*</span></label>
									<input type="time" name="hora_evaluacion_emprendimiento" id="hora_evaluacion_emprendimiento" class="form-control" required>
								</div>
              </div>
              <div class="row">
                <div class="col-md-4 col-sm-4 col-xs-12">
									<label>Descripcion <span class="required">*</span></label>
									<textarea type="text" name="descripcion_evaluacion_emprendimiento" id="descripcion_evaluacion_emprendimiento" class="form-control" data-parsley-maxlength="200"></textarea>
								</div>
                <div class="col-md-4 col-sm-4 col-xs-12">
									<label>Aceptación terminos evaluación <span class="required">*</span></label>
                  <select name="aceptacion_terminos_evaluacion_emprendimiento" id="aceptacion_terminos_evaluacion_emprendimiento" class="form-control">
                    <option value="1">  Si </option>
                    <option value="0"> No </option>
                  </select>
								</div>
                <div class="col-md-4 col-sm-4 col-xs-12">
									<label>Visibilidad Aplicación <span class="required">*</span></label>
                  <select name="visibilidad_aplicacion_evaluacion_emprendimiento" id="visibilidad_aplicacion_evaluacion_emprendimiento" class="form-control">
                    <option value="1">  Si </option>
                    <option value="0"> No </option>
                  </select>
								</div>
              </div>
              <div class="row">
                <div class="col-md-4 col-sm-4 col-xs-12">
                  <label>Comentario Obligatorio <span class="required">*</span></label>
                  <select name="comentario_obligatorio_evaluacion_emprendimiento" id="comentario_obligatorio_evaluacion_emprendimiento" class="form-control">
                    <option value="1">  Si </option>
                    <option value="0"> No </option>
                  </select>
                </div>
                <div class="col-md-4 col-sm-4 col-xs-12">
                  <label>Comentario Evaluacion Cerrado <span class="required">*</span></label>
                  <select name="comentario_evaluacion_cerrado_evaluacion_emprendimiento" id="comentario_evaluacion_cerrado_evaluacion_emprendimiento" class="form-control">
                    <option value="1">  Si </option>
                    <option value="0"> No </option>
                  </select>
                </div>
              </div>
            </div>
            {{-- Template buttons for question--}}

              <div class="btn-group-page buttons-for-question">
                <a id="add-question-q" class="text-button add-question"><i class="fa fa-copy"></i> Agregar pregunta </a>
                <br><br>
              </div>



							<div class="row">
								<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
									<button type="submit" id="createEvaluationButton" class="btn btn-success btn-block">Crear</button>
								</div>
							</div>
							{!! Form::close() !!}
						</div>
						<!-- end general form -->
					</div>

              	</div>
			</div>
		</div>
	</div>
</script>

@stop
