@extends('users.user')

@section('users.content')

    <div class="col-xs-12">
        <div class="x_panel content-users">
            <div class="x_content">
                <div class="x_title">
                    <h2>Usuario</h2>
                    <ul class="nav navbar-right panel_toolbox">
                        <li>
                            <a href="{{route('usuario.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
                        </li>
                    </ul>
                    <div class="clearfix"></div>
                </div>
                <div class="well">
                    {!! Form::open(array('route' => null,'id' => 'form-user', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
                        <div class="row">
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Nombre <span class="required">*</span></label>
                                <input type="text" name="nombre_usuario" id="nombre_usuario" class="form-control" value="" required>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Primer apellido <span class="required">*</span></label>
                                <input type="text" name="primer_apellido_persona" id="primer_apellido_persona" class="form-control" value="" required>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Segundo apellido</label>
                                <input type="text" name="segundo_apellido_persona" id="segundo_apellido_persona" class="form-control" value="">
                            </div>                            
                        </div>
                        <div class="row">
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Correo electrónico <span class="required">*</span></label>
                                <input type="text" name="correo_electronico" id="correo_electronico" class="form-control" value="" required>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Fecha nacimiento <span class="required">*</span></label>
                                <input type="text" name="fecha_nacimiento_usuario" id="fecha_nacimiento_usuario" class="form-control dateDefault" value="" required>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Sexo</label>
                                <select type="text" name="genero_persona" id="genero_persona" class="form-control" required>
                                    <option value="">Seleccione...</option>
                                    @foreach ($genders as $key => $value)
                                        <option value="{{ $key }}">{{ $value }}</option>
                                    @endforeach
                                </select>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Tipo de identificación</label>
                                <select type="text" name="tipo_identificacion_usuario" id="tipo_identificacion_usuario" class="form-control" required>
                                    <option value="">Seleccione...</option>
                                    @foreach ($identificationType as $value)
                                        <option value="{{ $value->codigo_tipo_identificacion }}">{{ $value->nombre_tipo_identificacion }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <div id="identification-user">
                                    {{-- Render template id=identification-user-tpl --}}
                                </div>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Celular <span class="required">*</span></label>
                                <input type="text" name="movil_usuario" id="movil_usuario" class="form-control" value="" required>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Ciudad/Municipio de residencia <span class="required">*</span></label>
                                <select name="codigo_ciudad" id="codigo_ciudad" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('ciudades.index') }}" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%" required>
                                </select>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Localidad</label>
                                <select name="codigo_localidad_ciudad" id="codigo_localidad_ciudad" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('ciudades.localidades.index') }}"  data-val="#codigo_ciudad" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%">
                                </select>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Barrio</label>
                                <select name="codigo_barrio_localidad" id="codigo_barrio_localidad" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('ciudades.localidades.barrios.index') }}" data-val="#codigo_localidad_ciudad" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%">
                                </select>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Nivel de educación</label>
                                <select type="text" name="codigo_nivel_educacion" id="codigo_nivel_educacion" class="form-control">
                                    <option value="">Seleccione...</option>
                                    @foreach ($levelsEducation as $value)
                                        <option value="{{ $value->codigo_nivel_educacion }}">{{ $value->nombre_nivel_educacion }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Profesión</label>
                                <select name="codigo_profesion_persona" id="codigo_profesion_persona" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('usuario.profesion.index') }}" data-param="list" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%">
                                </select>
                            </div>
                            <div class="col-md-4 col-sm-4 col-xs-12">
                                <label>Ocupación</label>
                                <select name="codigo_ocupacion_persona" id="codigo_ocupacion_persona" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('usuario.ocupacion.index') }}"  data-param="true" data-placeholder="Seleccione..." placeholder="Seleccione..." style="width: 100%">
                                    </select>
                            </div>
                        </div>
                        <br>
                        <div class="row">
                            <div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
                                <button type="submit" class="btn btn-success btn-block"> Crear</button>
                            </div>
                        </div>  
                    {!! Form::close() !!}
                </div>
            </div>
        </div>
    </div>

    {{-- Identification template --}}
    <script type="text/template" id="identification-user-tpl">
        <label>Número de identificación <span class="required">*</span></label>
		<input type="text" name="identificacion_usuario" id="identificacion_usuario" class="form-control <%- typeof(classInput) !== 'undefined' ? classInput : '' %> text-right" maxlength="<%- typeof(limit) !== 'undefined' ? limit: '' %>" required>
	</script>

@stop