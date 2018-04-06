{{-- single question & answer form --}}
<script type="text/template" id="form-single-answer-tpl">
	<h4><%- numero_pregunta_encuesta ? numero_pregunta_encuesta +'.' : '' %> <%- texto_pregunta_encuesta %></h4>
	<% if(texto_opcional_pregunta) { %>
		<p class="text-xmd gray-dark-text thin-text"><%- texto_opcional_pregunta %></p>
	<% } %>

	{{-- review answer --}}
	<% if(tipo_campo_pregunta == window._tp.typeQuestionField['select']) { %>
		<div class="row">
			<div class="col-md-3">
				<select name="pregunta_<%- codigo_pregunta_encuesta %>_opcion" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					<option>Seleccione...</option>
				</select>
			</div>
		</div>
	<% } else { %>
		<div class="row">
			<div class="col-md-12">
				<ul class="list-checked-form no-bullet">
					<% _.each(opciones, function(option) { %>
						<li>
							<input type="radio" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>" class="flat" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							<label for="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>"><%- option.texto_opcion_encuesta %></label>
						</li>
					<% }) %>
				</ul>
			</div>
		</div>
	<% } %>
</script>
