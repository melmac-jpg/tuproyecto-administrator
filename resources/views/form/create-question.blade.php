{{-- views/form/create-edit.blade.php --}}
@extends('form.form')

@section('form.content')
  <div class="col-xs-12">
    <div class="x_panel">
      <div class="x_content content-x">
        <div class="x_title">
          <h2>Formulario</h2>
          <ul class="nav navbar-right panel_toolbox">
            <li>
              <a href="{{route('formulario.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
            </li>
          </ul>
          <div class="clearfix">
          </div>
          <div class="well">
            <div class="row">
              <div class="col-md-4 col-sm-4 col-xs-12">
                <label>Título <span class="required">*</span></label>
                <input type="text" name="nombre_convocatoria" id="nombre_convocatoria" class="form-control" value="" required>
              </div>
              <div class="col-md-4 col-sm-4 col-xs-12">
                <label>Orientación <span class="required">*</span></label>
                <select name="codigo_orientacion_convocatoria" id="codigo_orientacion_convocatoria" class="form-control" required>
                  <option value="">Seleccione...</option>
                </select>
              </div>
              <div class="col-md-4 col-sm-4 col-xs-12">
                <label>Privacidad <span class="required">*</span></label>
                <select name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control">
                  <option value="">Seleccione...</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
@endsection
