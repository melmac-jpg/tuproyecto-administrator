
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
              @if (session('message'))
                <div class="alert alert-info">
                  {{ session('message') }}
                </div>
              @endif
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
                    <label>Municipio</label>
                    <select name="codigo_ciudad" id="codigo_ciudad" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('ciudades.index') }}" data-param="user_city" data-placeholder="Seleccione..."  placeholder="Seleccione..." style="width: 100%">
                    </select>
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-3 col-sm-12 col-xs-12 form-group">
                    <label>Numero de identificación</label>
                    <input type="text" name="identificacion_usuario" id="identificacion_usuario" class="form-control">
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-12">
                    <div class="text-center">
                      <button type="button" class="btn btn-primary btn-search"> Buscar</button>
                      <button type="button" class="btn btn-default btn-clear"> Limpiar</button>
                      @if( Auth::user()->ability('admin,super-admin', 'create', ['module'  => '/usuario']) )
                                            <a href="usuario/create" class="btn btn-success"> Crear</a>
                                        @endif
                      @if( Auth::user()->ability('admin,super-admin', 'export', ['module'  => '/usuario']) )
                        <button type="button" class="btn btn-info data-export"> Exportar</button>
                      @endif
                      <a
                        href="#upload-documents-container"
                        type="button"
                        class="btn btn-warning data-import"
                        title="Importar archivo para cargue usuarios"
                        >
                        Importar
                      </a>
                    </div>
                  </div>
                </div>
                {!! Form::close() !!}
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
                          <th class="column-title">Municipio</th>
                          <th class="column-title">Fecha de Aceptación de Términos</th>
                          <th class="column-title"> Actividad Detallada </th>
                      </tr>
                      </thead>
                      <tbody >
                      <!-- Render view  -->
                      </tbody>
                  </table>
              </div>
            </div>
            <div class="x_content">
                <div class="row">
									<div class="small-12 col-md-12 columns">
											<div id="upload-documents-container" class="editable-item">
												{{-- <input type="hidden" id="codigo_usuario" value="{{ $entityBuild->codigo_usuario }}"> --}}
												<section id="wrap-documents" class="">
													{{-- Render  Documents --}}
												</section>
											</div>
									</div>
								</div>
            </div>
          </div>
      </div>
    </script>

    <script type="text/template" id="buttons-action-activity-detail">
      <div class="btn-group tp_btn-group">
        <button type="button" class="btn btn-default dropdown-toggle" title="Opciones" data-toggle="dropdown" aria-expanded="false">
          <i class="fa fa-ellipsis-v"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-right" role="menu">
          <li>
            <a href="#" title="Detalles de actividad" class="btn btn-default btn-xs detail-activity" data-user="<%- full.codigo_usuario %>" data-turn="false" data-action="Detalle de actividad">
              <i class="fa fa-eye"></i> Ver detalles de actividad
            </a>
          </li>
        </ul>
      </div>
    </script>


  <script type="text/template" id="edit-upload-documents-form-tpl">
    {!! Form::open(array('route' => 'adjunto.proyecto.index', 'data-abide' => '', 'id' => 'form-edit-upload-documents')) !!}
      <div class="row">
        <div 
          class="col-xs-12 col-sm-4 col-md-12  text-center"
          style=""
        >
          <h4>Archivos adjuntos</h4>
        
            <p class="">
              En esta sección debes adjuntar el excel para cargar usuarios.
            </p>
      
        </div>
      </div>
      {{-- <input type="hidden" id="name_project" name="name_project" value="{{ $entityBuild->nombre_usuario }}"> --}}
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
                      name="codigo_documento"
                      id="codigo_documento"
                      class="browser-default valid  form-control parsley-success"
                      required
                      data-placeholder="Tipo"
                      placeholder="Tipo">
                      @foreach( App\Models\Param\Documento::getDocuments('entity') as $document)
                        <option
                          value="{{ $document->codigo_documento }}">
                          {{ $document->nombre_documento }}
                        </option>
                      @endforeach
                    </select>
                  </div>
                  <div class="col-xs-12  col-sm-4 col-md-6">
                    <label class="label-codigo_privacidad dark-text">
                      Privacidad
                      <select
                        name="codigo_privacidad_contenido"
                        id="codigo_privacidad_contenido"
                        class="browser-default valid form-control parsley-success"
                        required
                        data-placeholder="Privacidad"
                        placeholder="Privacidad">
                        @foreach( App\Models\Core\PrivacidadContenido::getPrivacyContent() as $item)
                          <option
                            value="{{ $item->codigo_privacidad_contenido }}"
                            {{ App\Models\Core\PrivacidadContenido::getPrivacy('public') == $item->codigo_privacidad_contenido ? 'selected' : '' }}>
                            {{ $item->nombre_privacidad_contenido }}
                          </option>
                        @endforeach
                      </select>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </script>
@stop
