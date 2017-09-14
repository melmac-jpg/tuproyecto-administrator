
@extends('users.user')

@section('users.content')
    {{-- ------------------ User Templates JS -------------------- --}}
    {{-- template User aside filter --}}
    <script type="text/template" id="user-list-tpl">
        <div class="col-md-12 col-sm-12 col-xs-12">
            <div class="x_panel">
                <div class="x_title">
                    <h2>Usuarios <small>Lista</small></h2>
                    <div class="clearfix"></div>
                </div>
                <div class="x_content">
					<div class="well">
						{!! Form::open(array('route' => null, 'id' => 'form-user-filter', 'class' =>'')) !!}
						<div class="row">
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Nombre</label>
								<input type="text" name="nombre_usuario" id="nombre_usuario" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Correo</label>
								<input type="text" name="correo_electronico" id="correo_electronico" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Nick Name</label>
								<input type="text" name="nickname_usuario" id="nickname_usuario" class="form-control">
							</div>
							<div class="col-md-3 col-sm-12 col-xs-12 form-group">
								<label>Ciudad</label>
								<select name="codigo_ciudad" id="codigo_ciudad" class="form-control"  data-placeholder="Selecciona una ciudad" placeholder="Selecciona una ciudad" tabindex="-1" >
									<option value="">Selecciona una opción</option>
									@foreach( App\Models\Core\Ciudad::getCities() as $value)
										<option value="{{ $value->key }}">{{ $value->value}}</option>
									@endforeach
								</select>
							</div>

							<div class="col-md-7 col-md-offset-5 ">
								<button type="button" class="btn btn-default btn-search btn-sm"> Buscar</button>
								<button type="button" class="btn btn-default btn-clear btn-sm"> Limpiar</button>
								@if( Auth::user()->ability('admin,super-admin', 'export', ['module'  => '/usuario']) )
									<button type="button" class="btn btn-success data-export btn-sm"> Exportar</button>
								@endif
							</div>
						{!! Form::close() !!}
						</div>
					</div>
					<br/>
                    <div class="table-responsive">
                        <table id="user-list-search-table" class="table table-striped table-bordered" data-page-length="15">
                            <thead>
                            <tr class="headings">
                                <th class="column-title">Nombre</th>
								<th class="column-title">Nick Name</th>
                                <th class="column-title">Correo</th>
								<th class="column-title">Fecha de Nacimiento</th>
                                <th class="column-title">Ciudad</th>
                                <th class="column-title">Fecha de Aceptación de Términos</th>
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

@stop
