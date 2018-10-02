{{-- browse result count --}}
<script type="text/template" id="browse-result-count-tpl">
	<span>Mostrando registros del <%- from %> al <%- to %> de un total de <%- totalRecords %> registros</span>
</script>

{{-- Pagination template --}}
<script type="text/template" id="pagination-tpl">
	<li class="arrow prev-page">
		<a href="#">Anterior</a>
	</li>
	<% _.each( items, function(item) { %>
		<li class="<%= item.classes %>">
			<a href="#<%= item.indx %>"><%- item.title %></a>
		</li>
	<% }); %>
	<li class="arrow next-page">
		<a href="#">Siguiente</a>
	</li>
</script>

{{-- Bootstrap-wysiwyg template --}}
<script type="text/template" id="bootstrap-wysiwyg-tpl">
    <div id="alerts"></div>
        <div class="btn-toolbar editor" data-role="editor-toolbar" data-target="#editor">
            <div class="btn-group">
                <a class="btn dropdown-toggle" data-toggle="dropdown" title="Font"><i class="fa fa-font"></i><b class="caret"></b></a>
                <ul class="dropdown-menu"></ul>
            </div>
            <div class="btn-group">
                <a class="btn dropdown-toggle" data-toggle="dropdown" title="Font Size"><i class="fa fa-text-height"></i>&nbsp;<b class="caret"></b></a>
                <ul class="dropdown-menu">
                    <li>
                      <a data-edit="fontSize 5">
                        <p style="font-size:17px">Huge</p>
                      </a>
                    </li>
                    <li>
                      <a data-edit="fontSize 3">
                        <p style="font-size:14px">Normal</p>
                      </a>
                    </li>
                    <li>
                      <a data-edit="fontSize 1">
                        <p style="font-size:11px">Small</p>
                      </a>
                    </li>
                </ul>
            </div>

            <div class="btn-group">
				<a class="btn" data-edit="bold" title="Bold (Ctrl/Cmd+B)"><i class="fa fa-bold"></i></a>
				<a class="btn" data-edit="italic" title="Italic (Ctrl/Cmd+I)"><i class="fa fa-italic"></i></a>
				<a class="btn" data-edit="strikethrough" title="Strikethrough"><i class="fa fa-strikethrough"></i></a>
				<a class="btn" data-edit="underline" title="Underline (Ctrl/Cmd+U)"><i class="fa fa-underline"></i></a>
            </div>

            <div class="btn-group">
                <a class="btn" data-edit="insertunorderedlist" title="Bullet list"><i class="fa fa-list-ul"></i></a>
                <a class="btn" data-edit="insertorderedlist" title="Number list"><i class="fa fa-list-ol"></i></a>
                <a class="btn" data-edit="outdent" title="Reduce indent (Shift+Tab)"><i class="fa fa-dedent"></i></a>
                <a class="btn" data-edit="indent" title="Indent (Tab)"><i class="fa fa-indent"></i></a>
            </div>

            <div class="btn-group">
				<a class="btn" data-edit="justifyleft" title="Align Left (Ctrl/Cmd+L)"><i class="fa fa-align-left"></i></a>
				<a class="btn" data-edit="justifycenter" title="Center (Ctrl/Cmd+E)"><i class="fa fa-align-center"></i></a>
				<a class="btn" data-edit="justifyright" title="Align Right (Ctrl/Cmd+R)"><i class="fa fa-align-right"></i></a>
				<a class="btn" data-edit="justifyfull" title="Justify (Ctrl/Cmd+J)"><i class="fa fa-align-justify"></i></a>
            </div>

            <div class="btn-group">
				<a class="btn dropdown-toggle" data-toggle="dropdown" title="Hyperlink"><i class="fa fa-link"></i></a>
				<div class="dropdown-menu input-append">
					<input class="span2" placeholder="URL" type="text" data-edit="createLink" />
					<button class="btn" type="button">Add</button>
				</div>
				<a class="btn" data-edit="unlink" title="Remove Hyperlink"><i class="fa fa-cut"></i></a>
            </div>

            <div class="btn-group">
				<a class="btn" title="Insert picture (or just drag & drop)" id="pictureBtn"><i class="fa fa-picture-o"></i></a>
				<input type="file" data-role="magic-overlay" data-target="#pictureBtn" data-edit="insertImage" />
            </div>

            <div class="btn-group">
				<a class="btn" data-edit="undo" title="Undo (Ctrl/Cmd+Z)"><i class="fa fa-undo"></i></a>
				<a class="btn" data-edit="redo" title="Redo (Ctrl/Cmd+Y)"><i class="fa fa-repeat"></i></a>
            </div>
        </div>
        <div id="editor" class="editor-wrapper"></div>
        <textarea name="descr" id="descr" style="display:none;"></textarea>
    </div>
</script>

{{-- post Discussion template --}}
<script type="text/template" id="discussion-item-tpl">
    <ul class="list-unstyled msg_list">
        <li>
            <a>
                <span class="image">
                    <img src="<%- imagen_usuario  %>" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')" alt="img" />
                </span>
                <span>
                    <span><strong><%- nombre_usuario %></strong></span>
                    <span class="time tp_time-discussion"><%- window.moment([fecha_discusion].join(' '), "YYYY-MM-DD HH:mm:ss").format("MMMM DD YYYY, h:mm:ss a") %></span>
                </span>
                <span class="message">
                    <%= texto_discucion %>
                </span>
                <span class="time">
                    <span href="#" class="show-comment-field" title="Haz un comentario">
                        <i class="fa fa-comment show-comment"><%- contador_comentarios_discucion %></i>
                    </span>
                </span>
            </a>
        </li>
    </ul>
    <div class="post-comments-box discussion-comments-box hidesoft">
        @if( Auth::check() )
            <div class="user-comment discussion-user-comment">
                <ul class="post-user-card messages-discussion">
                    <% if(!readonly) { %>
						<li>
	                        <a class="post-avatar">
	                            <img src="{{ Auth::user()->imagen_usuario ? Auth::user()->imagen_usuario :  Config::get('tuproyecto.avatar_image') }}" alt="{{ Auth::user()->nickname_usuario }}" alt="img" class="img-rounded" />
	                        </a>
	                    </li>
					<% } %>
                    <li>
						<% if(!readonly) { %>
                        <div class="comment-post-field textarea-post-discussion">
                            {!! Form::open( array('action' => null, 'data-abide' => '', 'class' => 'form-comment-discussion') ) !!}
                                <div class="row">
                                    <div class="col-xs-9 col-md-10">
                                        <textarea name="texto_comentario_discucion" placeholder="Escribe un comentario" rows="1" class="comment-discussion resizable_textarea form-control" required autofocus></textarea>
                                        <input type="hidden" name="codigo_discucion" value="<%- codigo_discucion %>">
                                    </div>
                                    <div class="col-xs-3 col-md-2">
                                        <button type="submit" class="btn btn-defaul btn-sm">Comentar</button>
                                    </div>
                                </div>
                            {!! Form::close() !!}
                        </div>
						<% } %>
                        <section class="comments-discussion-list hidesoft">
                            {{-- Render user commnet--}}
                        </section>
                    </li>
                </ul>
            </div>
        @endif

    </div>
</script>
{{-- comment discussion template --}}
<script type="text/template" id="comment-discussion-tpl">
    <ul class="list-unstyled msg_list messages-discussion-comment">
        <li>
            <a>
                <span class="image">
                    <img src="<%- imagen_usuario %>" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')" alt="img" />
                </span>
                <span>
                    <span><strong><%- nombre_usuario %></strong></span>
                    <span class="time"><%- window.moment([fecha_comentario, hora_comentario].join(' '), "YYYY-MM-DD HH:mm:ss").format("MMMM DD YYYY, h:mm:ss a") %></span>
                </span>
                <span class="message">
                    <%= texto_comentario %>
                </span>
            </a>
        </li>
    </ul>
</script>

{{-- section Confirm --}}
<script type="text/template" id="project-confirm-remove-tpl">
    <p>Esta seguro </p>
</script>

{{-- Template attachments file uploader --}}
<script type="text/template" id="qq-attachments-template">
	<div class="qq-uploader-selector qq-uploader qq-uploader-attachments" qq-drop-area-text="Arrastra un archivo hasta aquí">
		<div class="row">
			<div class="col-sm-12 col-md-4 col-md-offset-4 columns text-center">
				<div id="button-upload" class="qq-upload-button-selector qq-upload-btn-file btn btn-default">
					<div>Selecciona un archivo</div>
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
			<ul class="qq-upload-list-selector qq-upload-list-attachments list-unstyled" aria-live="polite" aria-relevant="additions removals">
				<li>
					<div class="qq-progress-bar-container-selector">
						<div role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" class="qq-progress-bar-selector qq-progress-bar"></div>
					</div>
					<div class="row">
						<div class="col-xs-12">
							<span class="qq-upload-spinner-selector qq-upload-spinner-circle"></span>
							<img class="qq-thumbnail-selector" qq-max-size="45" qq-server-scale>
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
					</div>
				</li>
			</ul>
		</div>
	</div>
</script>

{{-- Template for image loader --}}
<script type="text/template" id="qq-img-uploader-crop-template">
	<div class="qq-uploader-selector iuc__qq-uploader">
		<div class="qq-total-progress-bar-container-selector qq-total-progress-bar-container">
			<div role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" class="qq-total-progress-bar-selector qq-progress-bar qq-total-progress-bar"></div>
		</div>
		<div class="qq-upload-drop-area-selector qq-upload-drop-area" qq-hide-dropzone>
			<span class="qq-upload-drop-area-text-selector"></span>
		</div>
		<div class="qq-upload-button-selector qq-upload-btn-picture">
			<div>Cambiar imagen</div>
		</div>
		<span class="qq-drop-processing-selector qq-drop-processing">
			<span>Processing dropped files...</span>
			<span class="qq-drop-processing-spinner-selector qq-drop-processing-spinner"></span>
		</span>
		<ul class="qq-upload-list-selector" aria-live="polite" aria-relevant="additions removals">
			<li></li>
		</ul>
		<input type="hidden" id="crop_type" name="crop_type" />
		<input type="hidden" id="file_name" name="file_name" />
		<input type="hidden" id="file_type" name="file_type" />
		<input type="hidden" class="crop-x" name="x" />
		<input type="hidden" class="crop-y" name="y" />
		<input type="hidden" class="crop-w" name="w" />
		<input type="hidden" class="crop-h" name="h" />

		<dialog class="qq-alert-dialog-selector">
			<div class="qq-dialog-message-selector"></div>
			<div class="qq-dialog-buttons">
				<button class="qq-cancel-button-selector">Close</button>
			</div>
		</dialog>
		<dialog class="qq-confirm-dialog-selector">
			<div class="qq-dialog-message-selector"></div>
			<div class="qq-dialog-buttons">
				<button class="qq-cancel-button-selector">No</button>
				<button class="qq-ok-button-selector">Yes</button>
			</div>
		</dialog>
		<dialog class="qq-prompt-dialog-selector">
			<div class="qq-dialog-message-selector"></div>
			<input type="text">
			<div class="qq-dialog-buttons">
				<button class="qq-cancel-button-selector">Cancel</button>
				<button class="qq-ok-button-selector">Continue</button>
			</div>
		</dialog>
	</div>
</script>

{{-- Template for channel content --}}
<script type="text/template" id="multiselect-channel-content-tpl">
	<select multiple="multiple" class="keepOrder my-select" id="my-select" name="my-select[]" data-route="contenidocanal" data-id="<%- id_contenido %>" data-param="<%- tipo_contenido %>">
		<% _.each(channels, function (option) { %>
			<option value="<%- option.codigo_canal %>" <%- option.comparator ? 'selected' : '' %> ><%- option.nombre_canal %></option>
		<% }); %>
	</select>
</script>

{{-- Template for activities log --}}
<script type="text/template" id="activities-log-tpl">
	<div class="block_content">
		<%= description %> por <a class="blue" href="<%- window.Misc.urlFull( Route.route('usuario.show', {usuario: codigo_usuario})) %>"><%- nombre_usuario %></a>, <cite><%- moment(created_at).format("MMM DD YYYY, hh:mm a") %></cite>
	</div>
</script>

{{-- Button view more template --}}
<script type="text/template" id="btn-view-more-tpl">
	<div class="row btn-activity-view-more">
		<div class="col-xs-12 columns">
			<a href="" class="btn-view-more">Mostrar más</a>
		</div>
	</div>
</script>

{{-- Seo social template --}}
<script type="text/template" id="seo-social-tpl">
	<div class="x_panel">
		{{--  @php dd($object); @endphp  --}}
		{!! Form::open(['route' => null, 'id' => 'form-social-seo', 'class' =>'form-horizontal', 'data-parsley-validate'=>'']) !!}
			<div class="row">
				<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
					<label>Título </label>
					<input type="text" name="nombre_<%- social %>" id="nombre_<%- social %>" class="form-control" value="<%- nombre %>" >
				</div>
			</div>
			<div class="row">
				<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
					<label>Descripción </label>
					<textarea name="descripcion_<%- social %>" id="descripcion_<%- social %>" class="form-control" data-parsley-maxlength="200" value="<%- descripcion %>"><%- descripcion %></textarea>
				</div>
			</div>
			<div class="row">
				<div class="col-md-12">
					<label>Imagen</label>
					<div class="x_panel">
						{{-- Content crop and uploader image --}}
						<div id="wrap-uploader-tocrop" class="content-area-crop-image">
							<div class="row __fx-main-content">
								<div class="col-xs-12 col-md-6 __fx-column">
									<h5 class="green">Ajustar la imagen:</h5>
									<div class="clearfix">
										<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
										<div id="uploader-social-seo-image" class="uploader-social-seo-img iuc__image-uploader">
											<!-- Render image uploader -->
										</div>
									</div>
									<div id="image-crop-social-seo" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
										<img id="img-social-seo-tocrop" src="<%- imagen %>" class="iuc__image-to-crop" />
									</div>
								</div>
	
								<div class="col-xs-12 col-md-6 __fx-column">
									<h5 class="green">Vista previa:</h5>
									<p class="">Tamaño real de la imagen (780px X 520px)</p>
									<div id="preview-social-seo-img" class="iuc__content-image-preview" style="width:100%">
										<img id="social-seo-preview-tocrop" src="" class="" />
									</div>
								</div>
							</div>
	
							<input type="hidden" name="imagen_<%- social %>" value="<%- imagen %>" required>
							<button id="btn-to-crop-social-seo" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
						</div>
					</div>
				</div>
			</div>
			<div class="row">
				<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
					<button type="submit" class="btn btn-success btn-block">Editar</button>
				</div>
			</div>
		{!! Form::close() !!}
	</div>
</script>