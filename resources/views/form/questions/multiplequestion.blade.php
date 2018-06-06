{{-- multiple question & answer form --}}
<script type="text/template" id="form-multiple-answer-tpl">
	<div class="container-question">
		<div class="row">
			<div class="col-md-10 col-sm-10 col-xs-10 question-block-left">
				<h4><label><%- numero_pregunta_encuesta ? numero_pregunta_encuesta +'.' : '' %> <%= texto_pregunta_encuesta %> <% if(!opcional_pregunta_encuesta){ %><span class="required">*</span><% } %></label></h4>
				<% if(texto_opcional_pregunta) { %>
					<p class="text-xmd gray-dark-text thin-text"><%= texto_opcional_pregunta %></p>
					<% } %>
				<% if(tipo_campo_pregunta == window._tp.typeQuestionField['select']) { %>
					<div class="row">
						<div class="col-md-4 col-sm-6 col-xs-12 tp_input-type">
							<select name="pregunta_<%- codigo_pregunta_encuesta %>_opcion" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control">
								<option>Seleccione...</option>
							</select>
						</div>
					</div>
				<% } else { %>
					<div class="row">
						<div class="col-md-12 col-sm-12 col-xs-12">
							<ul class="list-checked-form no-bullet">
								<% _.each(opciones, function (option) { %>
									<li>
										<div class="checkbox-inline">
											<label class="checkbox-inline">
												<input type="checkbox" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>" class="flat">
												<label for="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>"><%- option.texto_opcion_encuesta %></label>
											</label>
										</div>
									</li>
								<% }) %>
							</ul>
						</div>
					</div>
				<% } %>
				<div class="actions-question text-center">
					{{-- Render id="actions-question-tpl" --}}
				</div>
			</div>
			<div class="col-md-2 col-sm-2 col-xs-2 text-center">
				<div class="question-block-right">
					<ul class="list-checked-form">
						<li>
							<a href="#" class="edit-question" title="Editar opción" data-option=""><i class="fa fa-pencil"></i> Editar
							</a>
						</li>
						<!-- <li>
							<a href="#" class="move" title="Mover opción" data-option=""><i class="fa fa-arrows"></i> Mover
							</a>
						</li> -->
						<li>
							<a href="#" class="inactive" title="Editar opción" data-option=""><i class="fa fa-times"></i> Eliminar
							</a>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</script>
