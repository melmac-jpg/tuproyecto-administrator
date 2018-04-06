{{-- open question & answer form --}}
<script type="text/template" id="form-open-question-tpl">
	<h4><%- numero_pregunta_encuesta ? numero_pregunta_encuesta +'.' : '' %> <%- texto_pregunta_encuesta %></h4>
	<% if(texto_opcional_pregunta) { %>
		<p class="text-xmd gray-dark-text thin-text"><%- texto_opcional_pregunta %></p>
	<% } %>

	<div class="row">
		<div class="col-md-12">
			<% if( !tipo_campo_pregunta || !_.contains(['full_year','longText','cities','pass_confirm','agree_terms','date','before_date','number_format', 'ciiu', 'education_level', 'economic_sector', 'currency', 'negative_currency', 'phone', 'integer', 'identification'], _.findKey(window._tp.typeQuestionField, function(type){return type == tipo_campo_pregunta;})) ) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0"  class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['full_year']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" placeholder="YYYY" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					</div>
				</div>

			<% }else if(tipo_campo_pregunta == window._tp.typeQuestionField['longText']) { %>

				<div class="row">
					<div class="col-md-3">
						<textarea name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>></textarea>
					</div>
				</div>

			<% }else if(tipo_campo_pregunta == window._tp.typeQuestionField['cities']) { %>

				<div class="row">
					<div class="col-md-3">
						<select name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							<option>Seleccione...</option>
						</select>
					</div>
				</div>

			<% }else if(tipo_campo_pregunta == window._tp.typeQuestionField['pass_confirm']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="password" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
						<label for="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" data-error="La clave solo acepta caracteres alfanuméricos sin acentos, ni caracteres extraños.">Contraseña</label>
					</div>
					<div class="col-md-3">
						<input type="password" value="" data-equalto="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0"class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
						<label for="" data-error="Las claves no coinciden">Confirmar contraseña</label>
					</div>
				</div>

			<% }else if(tipo_campo_pregunta == window._tp.typeQuestionField['agree_terms']) { %>

				<div class="row">
					<div class="col-md-4">
						<div class="checkbox-inline">
							<label class="checkbox-inline">
								<input type="checkbox" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="flat" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
								<label for="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="label-terms dark-text">
								</label>
							</label>
						</div>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['date'] || tipo_campo_pregunta == window._tp.typeQuestionField['before_date']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %> >
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['number_format']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['ciiu']) { %>

				<div class="row">
					<div class="col-md-3">
						<select name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							<option>Seleccione...</option>
						</select>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['education_level']) { %>

				<div class="row">
					<div class="col-md-3">
						<select name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							<option>Seleccione...</option>
						</select>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['economic_sector']) { %>

				<div class="row">
					<div class="col-md-3">
						<select name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
							<option>Seleccione...</option>
						</select>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['currency'] || tipo_campo_pregunta == window._tp.typeQuestionField['negative_currency']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['phone']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0"  class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %> >
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['integer']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0" class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					</div>
				</div>

			<% } else if(tipo_campo_pregunta == window._tp.typeQuestionField['identification']) { %>

				<div class="row">
					<div class="col-md-3">
						<input type="text" name="pregunta_<%- codigo_pregunta_encuesta %>" id="pregunta_<%- codigo_pregunta_encuesta %>_opcion_0"  class="form-control" data-abide-validator="<%- pregunta_padre ? 'requiredOf' : '' %>" <%- pregunta_padre ? 'data-requiredof=pregunta_'+ pregunta_padre + '_opcion_'+ (codigo_opcion_encuesta ? codigo_opcion_encuesta : '0') : '' %> <%- subpregunta_pregunta ? 'area-has-subquestion' : '' %>>
					</div>
				</div>

			<% } %>
		</div>
	</div>
</script>
