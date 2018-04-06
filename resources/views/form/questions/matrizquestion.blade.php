{{-- Matriz question form --}}
<script type="text/template" id="form-matriz-question-tpl">
	<h4><%- numero_pregunta_encuesta ? numero_pregunta_encuesta +'.' : '' %> <%- texto_pregunta_encuesta %></h4>
	<% if(texto_opcional_pregunta) { %>
		<p class="text-xmd gray-dark-text thin-text"><%- texto_opcional_pregunta %></p>
	<% } %>
	<table class="table">
		<thead>
			<tr>
				<th><%- titulo_opciones_pregunta ? titulo_opciones_pregunta : '' %></th>
				<% _.each(campos_opciones, function (fieldOption) { %>
					<th data-field="head_<%- fieldOption.codigo_opcion_encuesta %>"><%- fieldOption.texto_opcion_encuesta %></th>
				<% }); %>
			</tr>
		</thead>

		<tbody>
			<% _.each(opciones, function (option) { %>
				<tr>
					<th id="matriz-option-<%- option.codigo_opcion_encuesta %>" class="<%- option.calculado_opcion_encuesta ? 'dark-text bold-text' : ''%>"><%- option.texto_opcion_encuesta %></th>
					<% _.each(campos_opciones, function (fieldOption) {
						var typeField = option.tipo_campo_opcion || tipo_campo_pregunta;
						fieldOption.tipo_campo_opcion && (typeField = fieldOption.tipo_campo_opcion);
					%>
						<td headers="matriz-option-<%- option.codigo_opcion_encuesta %>">
						<% if( !typeField || !_.contains(['full_year','date','before_date','number_format','currency','negative_currency','single_check','multiple_check','percentage','integer','select','cities','image'], _.findKey(window._tp.typeQuestionField, function(type){return type == typeField;})) ) { %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.referencia_opcion_encuesta || fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							</div>

						<% } else if(typeField == window._tp.typeQuestionField['full_year']) { %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" placeholder="YYYY" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							</div>

						<% } else if(typeField == window._tp.typeQuestionField['date'] || typeField == window._tp.typeQuestionField['before_date']) { %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							</div>

						<% } else if(typeField == window._tp.typeQuestionField['number_format']) { %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.referencia_opcion_encuesta || fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %> >
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['currency'] || typeField == window._tp.typeQuestionField['negative_currency']) { %>
							<% var maskNegative = typeField == window._tp.typeQuestionField['negative_currency'] ? 'ncurrencyMasks' : 'currencyMasks'; %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.referencia_opcion_encuesta || fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['single_check'] ) { %>

							<div class="">
								<input type="radio" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
								<label for="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>"></label>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['multiple_check'] ) { %>

							<div class="">
								<input type="checkbox" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" class="flat">
								<label for="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>"></label>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['percentage'] ) { %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.referencia_opcion_encuesta || fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['integer'] ) { %>

							<div class="">
								<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.referencia_opcion_encuesta || fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['select'] ) { %>

							<div class="">
								<select name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
									<option>Seleccione...</option>
								</select>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['cities'] ) { %>

							<div class="">
								<select name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" class="form-control">
									<option>Seleccione...</option>
								</select>
							</div>

						<% } else if( typeField == window._tp.typeQuestionField['image'] ) { %>

							<div class="wrapper-image-form field-with-image">
								<div class="item-gallery-image image-area-drop">
									<a class="upload-image-form-question" title="Cargar imagen">
										<img id="image-thumb-<%- codigo_pregunta_encuesta +'_'+ option.codigo_opcion_encuesta +'_'+ fieldOption.codigo_opcion_encuesta %>" src="" class="thumbnail-image-form item-thumb">
										<i class="mdi mdi-plus hidesoft"></i>
									</a>
								</div>
								<input type="hidden" name="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_<%- option.codigo_opcion_encuesta %>_campo_<%- fieldOption.codigo_opcion_encuesta %>" class="form-control">
							</div>

						<% } %>
						</td>
					<% }); %>
				</tr>
			<% }); %>
		</tbody>
	</table>
</script>
