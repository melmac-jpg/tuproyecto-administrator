@extends('article.article')

@section('article.content')
	{{-- ------------------ Article Templates JS -------------------- --}}
	{{-- template Article aside filter --}}
	<script type="text/template" id="list-article-tpl">
		<div class="col-md-12 col-sm-12 col-xs-12">
	        <div class="x_panel">
		        <div class="x_title">
		            <h2>Contenido <small>Lista</small></h2>
		            <div class="clearfix"></div>
		        </div>
				<div class="x_content">
					<div class="well">
		                {!! Form::open(array('action' => null, 'id' => 'form-articles-filter')) !!}
	                        <div class="control-group">
				                <div class="col-md-6 col-sm-4 col-xs-12 form-group has-feedback">
			                        <input type="text" class="form-control has-feedback-left" id="nombre_contenido" name="nombre_contenido" placeholder="Nombre contenido">
		                      	</div>
		                      	<div class="col-md-6 col-sm-4 col-xs-12 form-group">
			                       <select id="privacity" name="privacity" class="choice-select form-control" tabindex="-1">
			                            <option></option>
			                            <option value=1>Propio</option>
			                            <option value=2>Publico</option>
			                        </select>
		                      	</div>
	                        </div>
	                        <div class="col-md-7 col-md-offset-5">
	                          	<button type="button" class="btn btn-default data-filter btn-sm"> Buscar</button>
			                	<button type="button" class="btn btn-default data-clean btn-sm"> Limpiar</button>
			                	<a href="{{ route('contenido.create') }}" class="btn btn-default btn-sm" >Agregar</a>
	                        </div> 
	                      	
				        {!! Form::close() !!}
				    </div> 
					<div class="table-responsive">
						<table class="table table-striped jambo_table bulk_action" id="browse-list-article">
							<thead>
								<tr class="headings">
									<th class="column-title">Nombre</th>
									<th class="column-title">Fecha</th>
									<th class="column-title">Url</th>
								</tr>
							</thead>
							@include('public.noresults', ['message' => 'No hay Convocatorias'])
							<tbody >
								<!-- Render view  -->
							</tbody>
						</table>
						<div class="wrap-pagination navbar-right">
							<!-- Render Pagination-->
						</div>
					</div>
				</div>
			</div>
		</div>
	</script>

	{{-- item article list --}}
	<script type="text/template" id="item-article-list-tpl">
        <td><%- nombre_contenido %></td>
        <td><%- fecha_contenido %></td>
        <td><%- url_contenido %></td>
	</script>

	{{-- create article --}}
	<script type="text/template" id="create-article-tpl">
        <div class="col-md-12 col-sm-12 col-xs-12">
	        <div class="x_panel">
		        <div class="x_title">
		            <h2>Contenido <small>Crear</small></h2>
		            <ul class="nav navbar-right panel_toolbox">
                      	<li>
                      	<a href="<%= window.Misc.urlFull(Route.route('contenido.index'))%>"><i class="fa fa-chevron-left"></i> Atrás</a>
                      	</li>
                    </ul>
		            <div class="clearfix"></div>
		        </div>
				<div class="x_content">
					{!! Form::open(array('action' => null, 'id' => 'form-create-articles', 'class' => 'form-horizontal form-label-left')) !!}
						 <div class="col-md-7 col-md-offset-5">
                          	<button type="button" class="btn btn-default data-filter btn-md"> Crear</button>
                          	<>
                        </div> 
						<div class="item form-group">
		                    <label class="control-label col-md-3 col-sm-3 col-xs-12" for="nombre_contenido">Nombre contenido <span class="required">*</span>
		                    </label>
		                    <div class="col-md-6 col-sm-6 col-xs-12">
		                      <input id="nombre_contenido" class="form-control col-md-7 col-xs-12" data-validate-length-range="6" data-validate-words="2" name="nombre_contenido" placeholder="Nombre contenido" required="required" type="text">
		                    </div>
		                </div>
		                <div class="item form-group">
	                        <label class="control-label col-md-3 col-sm-3 col-xs-12" for="resumen_contenido">Resumen <span class="required">*</span>
	                        </label>
	                        <div class="col-md-6 col-sm-6 col-xs-12">
	                          <textarea id="resumen_contenido" required="required" name="resumen_contenido"  placeholder="Resumen contenido" class="form-control col-md-7 col-xs-12"></textarea>
	                        </div>
	                    </div>
	                    <div class="item form-group">
		                    <label class="control-label col-md-3 col-sm-3 col-xs-12" for="url_contenido">Url <span class="required">*</span>
		                    </label>
		                    <div class="col-md-6 col-sm-6 col-xs-12">
		                      <input id="url_contenido" class="form-control col-md-7 col-xs-12" data-validate-length-range="6" data-validate-words="2" name="url_contenido" placeholder="Url contenido" required="required" type="text">
		                    </div>
		                </div>
		                <div class="item form-group">
		                	 <label class="control-label col-md-3 col-sm-3 col-xs-12" for="texto_contenido">Tipo <span class="required">*</span>
		                    </label>
		                    <div class="col-md-6 col-sm-6 col-xs-12">
		                    	<select name="tipo_contenido" class="choice-select form-control" data-placeholder="Tipo">
									<option value=""></option>
									@foreach( App\Models\Core\TipoContenido::getTypes() as $type)
										<option value="{{ $type->codigo_tipo_contenido }}">{{ $type->nombre_tipo_contenido }}</option>
									@endforeach
								</select>
		                    </div>
		                </div>
		                <div class="item form-group">
		                	 <label class="control-label col-md-3 col-sm-3 col-xs-12" for="texto_contenido">Landing <span class="required">*</span>
		                    </label>
		                    <div class="col-md-6 col-sm-6 col-xs-12">
		                    	<select id="privacity" name="privacity" class="choice-select form-control" tabindex="-1">
		                            <option></option>
		                            <option value="true">Si</option>
		                            <option value="false">No</option>
		                        </select>
		                    </div>
		                </div>
		                <div class="item form-group">
		                	 <label class="control-label col-md-3 col-sm-3 col-xs-12" for="texto_contenido">Privacidad <span class="required">*</span>
		                    </label>
		                    <div class="col-md-6 col-sm-6 col-xs-12">
		                    	<select id="privacity" name="privacity" class="choice-select form-control" tabindex="-1">
			                            <option></option>
			                            <option value=1>Propio</option>
			                            <option value=2>Publico</option>
			                    </select>
		                    </div>
		                </div>
		                <div class="item form-group">
		                	 <label class="control-label col-md-3 col-sm-3 col-xs-12" for="texto_contenido">Contenido <span class="required">*</span>
		                    </label>
		                    <div class="col-md-6 col-sm-6 col-xs-12">
		                    	<div id="wysiwygView-text"></div>
		                    </div>
		                </div>


		            {!! Form::close() !!}    
				</div>
                <div class="item form-group">
                	 <label class="control-label col-md-3 col-sm-3 col-xs-12" for="texto_contenido">Contenido <span class="required">*</span>
                    </label>
                    <div class="col-md-6 col-sm-6 col-xs-12">
	                    <!--<form action="form_upload.html" class="dropzone"></form>-->
	                    <div class="container">
					        <div class="row"    >
					            <div class="panel panel-primary">
					                <div class="panel-heading">
					                    Dropzone
					                </div>
					                <div class="panel-body">
					                    {!! Form::open(['route'=> 'file.temp', 'method' => 'POST', 'files'=>'true', 'id' => 'my-dropzone' , 'class' => 'dropzone']) !!}
					                    <div class="dz-message" style="height:200px;">
					                        Drop your files here
					                    </div>
					                    <div class="dropzone-previews"></div>
					                    <button type="submit" class="btn btn-success" id="submit">Save</button>
					                    {!! Form::close() !!}
					                </div>
					            </div>
					        </div>
					    </div>
                    </div>
                </div>
			</div>
		</div>

	</script>
@stop
