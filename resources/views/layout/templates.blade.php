{{-- Pagination template --}}
<script type="text/template" id="pagination-tpl">
	<li class="arrow start-page"><a href="#">&lt;</a></li>
	<li class="arrow prev-page"><a href="#">Anterior</a></li>
	<% _.each( items, function(item) { %>
		<li class="<%= item.classes %>">
			<a href="#<%= item.indx %>"><%- item.title %></a>
		</li>
	<% }); %>
	<li class="arrow next-page"><a href="#">Siguiente</a></li>
	<li class="arrow end-page"><a href="#">&gt;</a></li>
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
                    <img src="<%- imagen_usuario  %>" alt="img" />
                </span>
                <span>
                    <span><strong><%- nombre_usuario %></strong></span>
                    <span class="time"><%- window.moment([fecha_discusion].join(' '), "YYYY-MM-DD HH:mm:ss").format("MMMM DD YYYY, h:mm:ss a") %></span>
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
                    <li>
                        <a class="post-avatar">
                            <img src="{{{ Auth::user()->imagen_usuario ? Auth::user()->imagen_usuario :  Config::get('tuproyecto.avatar_image') }}}" alt="{{{ Auth::user()->nickname_usuario }}}" alt="img" class="img-rounded" />
                        </a>
                    </li>
                    <li>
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
                    <img src="<%- imagen_usuario  %>" alt="img" />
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

<script type="text/template" id="content-list-tpl">
	<li>
		<div id="tp_article-left-box">
			<div class="row">
				<div class="col-xs-12">
					<div class="col-lg-2 col-md-4 col-sm-3">
						<img src="<%= imagen_contenido %>" alt="img" />
					</div>
					<div class="col-lg-8 col-md-6 col-sm-5">
						<div class="content-item-list">
							<h5 class="title-item-list ellipsis">
								<a href="<%= window.Misc.urlFull( Route.route('contenido.show', {contenido: codigo_contenido }) ) %>" title="Ver contenido"><%- nombre_contenido %>
								</a>
							</h5>
							<p class="description-project-item text-justify ellipsis"><%- resumen_contenido %></p>
						</div>
					</div>
					<div class="col-lg-2 col-md-2 col-sm-4">
						<div class="tp_btn-content-edit">
							<a href="<%= window.Misc.urlFull(Route.route('contenido.edit', {contenido: codigo_contenido}) ) %>" title="Editar contenido" class="btn btn-primary btn-xs primary">
								<i class="glyphicon glyphicon-pencil"></i> Editar
							</a>
							<% if(codigo_estado == window._tp.getState['active']) { %>
								<a href="" title="Inactivar contenido" class="btn btn-danger btn-xs danger">
									<i class="glyphicon glyphicon-remove"></i> Inactivar
								</a>
							<% }else{ %>
								<a href="" title="Ativar contenido" class="btn btn-success btn-xs success">
									<i class="glyphicon glyphicon-ok"></i> Activar
								</a>
							<% } %>
						</div>
						<div class="tp_article-list time text-right"><%- moment(fecha_contenido+' '+hora_contenido).format("L h:mm:ss a") %>
						</div>
					</div>
				</div>
			</div>
		</div>
	</li>
</script>

<script type="text/template" id="course-list-tpl">
	<li>
		<div id="tp_article-left-box">
			<div class="row">
				<div class="col-xs-12">
					<div class="col-lg-2 col-md-4 col-sm-3">
						<img src="<%= imagen_curso %>" alt="img" />
					</div>
					<div class="col-lg-8 col-md-6 col-sm-5">
						<div class="content-item-list">
							<h5 class="title-item-list ellipsis">
								<a href="<%= window.Misc.urlFull( Route.route('curso.show', {curso: codigo_curso }) ) %>" title="Ver curso"><%- nombre_curso %>
								</a>
							</h5>
							<p class="description-project-item text-justify ellipsis"><%- descripcion_curso %></p>
						</div>
					</div>
					<div class="col-lg-2 col-md-2 col-sm-4">
						<div class="tp_btn-content-edit">
							<a href="<%= window.Misc.urlFull(Route.route('curso.edit', {curso: codigo_curso}) ) %>" title="Editar curso" class="btn btn-primary btn-xs primary">
								<i class="glyphicon glyphicon-pencil"></i> Editar
							</a>
							<% if(codigo_estado == window._tp.getState['active']) { %>
								<a href="" title="Inactivar curso" class="btn btn-danger btn-xs danger">
									<i class="glyphicon glyphicon-remove"></i> Inactivar
								</a>
							<% }else{ %>
								<a href="" title="Ativar curso" class="btn btn-success btn-xs success">
									<i class="glyphicon glyphicon-ok"></i> Activar
								</a>
							<% } %>
						</div>
						<div class="tp_article-list time text-right"><%- moment(fecha_apertura_curso).format("L a") %>
						</div>
					</div>
				</div>
			</div>
		</div>
	</li>
</script>

{{-- browse result count --}}
<script type="text/template" id="browse-result-count-tpl">
	<span class="bold-text"><%- from %> - <%- to %> <span class="lighter-text">de</span> <%- totalRecords %></span>
</script>
