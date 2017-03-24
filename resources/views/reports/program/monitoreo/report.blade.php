@extends('reports.layout')
@section('content')
	<!-- /*<style>
		table, th, td {
			border: 2px solid #000000;
		}

		.base-style {
			text-align: center;
		}

		.transversal{
			background-color: #CBE1EB;
		}

		.reto1-4{
			background-color: #FAD8B6;
		}

		.reto2-4{
			background-color: #FABCB6;
		}

		.reto2-3-4{
			background-color: #A3A2FA;
		}

		.transversal2{
			background-color: #CAF1FB;
		}

		.reto3-4{
			background-color: #B4ECCC;
		}

		.reto4{
			background-color: #C0565D;
		}
	</style>*/ -->
	<table border="1">
		<thead>
			<tr>
				<th colspan="43" class="base-style transversal">TRANSVERSAL</th>
				<th colspan="14" class="base-style reto1-4">RETO 1 - RETO 4</th>
				<th colspan="19" class="base-style reto2-4">RETO 2 - RETO 4</th>
				<th colspan="5" class="base-style reto2-3-4">RETO 2 - RETO 3 - RETO 4</th>
				<th class="base-style transversal2">TRANSVERSAL</th>
				<th colspan="36" class="base-style reto3-4">RETO 3 - RETO 4</th>
				<th colspan="13" class="base-style reto4">RETO 4</th>
			</tr>
			<tr>
				<th rowspan="3" class="base-style transversal">Código Secuencial</th>
				<th rowspan="3" class="base-style transversal">Fecha de Postulación/Registro</th>
				<th rowspan="3" class="base-style transversal">Tienes empresa legalmente constituida (SI/NO)</th>
				<th rowspan="3" class="base-style transversal">Tipo de Postulación (Persona Natural / Persona Jurídica) Proyecto-Empresa</th>
				<th rowspan="3" class="base-style transversal">Nombre proyecto/Empresa</th>
				<!-- <th colspan="14" class="base-style transversal">Emprendedor (No tiene empresa legalmente constituida)</th>
				<th colspan="21" class="base-style transversal">Persona Jurídica</th> -->
				<th rowspan="3" class="base-style transversal">CIIU</th>
				<th rowspan="3" class="base-style transversal">Actividad Económica</th>
				<th rowspan="3" class="base-style transversal">Sector Económico o Industria</th>
				<th rowspan="3" class="base-style reto1-4">Puntaje Inicial Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Fecha de asignación de la postulación al evaluador</th>
				<th rowspan="3" class="base-style reto1-4">Puntaje Criterio 1 Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Puntaje Criterio 2 Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Puntaje Criterio 3 Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Puntaje Criterio 4 Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Total Puntaje Final Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Sector Económico o Industria Ajustado por Evaluador</th>
				<th rowspan="3" class="base-style reto1-4">Observaciones Evaluación Reto 1</th>
				<th rowspan="3" class="base-style reto1-4">Nombre del Evaluador Reto 1.2</th>
				<th rowspan="3" class="base-style reto1-4">Fecha Evaluación Reto 1.2</th>
				<th rowspan="3" class="base-style reto1-4">Fecha de asignación de la postulación al evaluador</th>
				<th rowspan="3" class="base-style reto1-4">Fecha de Notificación</th>
				<th rowspan="3" class="base-style reto1-4">Fecha y hora de emisión del reporte</th>
				<th rowspan="3" class="base-style reto2-4">Fecha del Conversatorio</th>
				<th rowspan="3" class="base-style reto2-4">Hora de Inicio del conversatorio</th>
				<th rowspan="3" class="base-style reto2-4">Experto 1. Inversionista</th>
				<th rowspan="3" class="base-style reto2-4">Experto 2. Desarrollo de Negocios</th>
				<th rowspan="3" class="base-style reto2-4">Experto 3. Experto Sectorial</th>
				<th rowspan="3" class="base-style reto2-4">Puntaje Criterio 1 Reto 2</th>
				<th rowspan="3" class="base-style reto2-4">Puntaje Criterio 2 Reto 2</th>
				<th rowspan="3" class="base-style reto2-4">Puntaje Criterio 3 Reto 2</th>
				<th rowspan="3" class="base-style reto2-4">Puntaje Criterio 4 Reto 2</th>
				<th rowspan="3" class="base-style reto2-4">Puntaje Final Reto 2</th>
				<th rowspan="3" class="base-style reto2-4">Recomendaciones / Comentarios de Líder Reto 2 a Reto 4</th>
				<th rowspan="3" class="base-style reto2-4">Fecha Notificación Reto 2</th>
				<th rowspan="3" class="base-style reto2-4">Número de Notificación</th>
				<th rowspan="3" class="base-style reto2-4">Recomendación 1</th>
				<th rowspan="3" class="base-style reto2-4">Recomendación 2</th>
				<th rowspan="3" class="base-style reto2-4">Recomendación 3</th>
				<th rowspan="3" class="base-style reto2-4">Recomendación 4</th>
				<th rowspan="3" class="base-style reto2-4">Recomendación 5</th>
				<th rowspan="3" class="base-style reto2-4">Recomendación 6</th>
				<th rowspan="3" class="base-style reto2-3-4">Valor de la Llave en Números</th>
				<th rowspan="3" class="base-style reto2-3-4">Valor de la Llave en Letras</th>
				<th rowspan="3" class="base-style reto2-3-4">Categoría de Servicio  1</th>
				<th rowspan="3" class="base-style reto2-3-4">Categoría de Servicio  2</th>
				<th rowspan="3" class="base-style reto2-3-4">Categoría de Servicio  3</th>
				<th rowspan="3" class="base-style transversal2">Estado del Empresario</th>
				<!-- <th colspan="8" class="base-style reto3-4">Empresario</th> -->
				<!-- <th colspan="12" class="base-style reto3-4">Empresario y Asesor</th>
				<th colspan="16" class="base-style reto3-4">Asesor de Servicio</th> -->
				<th rowspan="3" class="base-style reto4">¿Cómo genera ingresos tu empresa o negocio?</th>
				<th rowspan="3" class="base-style reto4">Describe tu producto (bien o servicio) innovador</th>
				<th rowspan="3" class="base-style reto4">¿Qué problema o necesidad del mercado resuelve tu producto (bien o servicio) innovador?</th>
				<th rowspan="3" class="base-style reto4">¿Cómo resuelve ese problema tu producto (bien o servicio) innovador? ¿Qué es lo innovador de tu producto (bien o servicio) ¿qué tiene de diferente con respecto a otros productos que resuelven el mismo problema o necesidad)?</th>
				<th rowspan="3" class="base-style reto4">¿Cuál es el perfil de tu cliente?</th>
				<th rowspan="3" class="base-style reto4">¿Cuál es el tamaño de mercado al que puede llegar tu producto (bien o servicio)? ¿Cuántos clientes, cuánto dinero, eso representa qué porcentaje del total?</th>
				<th rowspan="3" class="base-style reto4">¿La empresa tiene intenciones de expandirse a otros mercados fuera de su mercado actual ? Describe.</th>
				<th rowspan="3" class="base-style reto4">¿Qué haces mejor que tu competencia? ¿Qué distingue a tu empresa frente a la competencia? ¿Quiénes son tus competidores?</th>
				<th rowspan="3" class="base-style reto4">¿Cuáles son los principales retos que tu empresa enfrentará en los próximos 5 años? ¿Cómo te estás preparando?</th>
				<th rowspan="3" class="base-style reto4">Indica las ventas registradas de tu empresa o negocio en pesos colombianos del año en curso</th>
				<th rowspan="3" class="base-style reto4">Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador) en pesos colombianos del año en curso</th>
				<th rowspan="3" class="base-style reto4">Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador)  en pesos colombianos en el año 2015</th>
				<th rowspan="3" class="base-style reto4">POR FAVOR INCLUIR TODOS LOS CAMPOS DEL NUEVO FORMULARIO</th>
			</tr>
			<tr>
				<th rowspan="2" class="base-style transversal">Género</th>
				<th rowspan="2" class="base-style transversal">Primer Nombre (campo obligatorio)</th>
				<th rowspan="2" class="base-style transversal">Segundo Nombre</th>
				<th rowspan="2" class="base-style transversal">Apellidos Completos (campo obligatorio)</th>
				<th rowspan="2" class="base-style transversal">Tipo de Documento</th>
				<th rowspan="2" class="base-style transversal">No. Identificación</th>
				<th rowspan="2" class="base-style transversal">Lugar de Expedición</th>
				<th rowspan="2" class="base-style transversal">Número de Teléfono</th>
				<th rowspan="2" class="base-style transversal">Número de Celular</th>
				<th rowspan="2" class="base-style transversal">Correo Electrónico</th>
				<th rowspan="2" class="base-style transversal">Ciudad de Recidencia</th>
				<th rowspan="2" class="base-style transversal">Departamento</th>
				<th rowspan="2" class="base-style transversal">Dirección de Correspondencia</th>
				<th rowspan="2" class="base-style transversal">Código Postal</th>
				<!-- <th colspan="13" class="base-style transversal">Datos de Representante Legal</th>
				<th colspan="6" class="base-style transversal">Datos de Contacto</th> -->
				<th rowspan="3" class="base-style transversal">NIT</th>
				<th rowspan="3" class="base-style transversal">Razón Social</th>
				<!-- <th colspan="6" class="base-style reto3-4">Vinculación de Clientes</th>
				<th colspan="12" class="base-style reto3-4">Acuerdos de Negociación</th>
				<th colspan="18" class="base-style reto3-4">Pago del Servicio</th> -->
			</tr>
			<tr>
				<th class="base-style transversal">Género</th>
				<th class="base-style transversal">Primer Nombre (campo obligatorio)</th>
				<th class="base-style transversal">Segundo Nombre</th>
				<th class="base-style transversal">Apellidos Completos (campo obligatorio)</th>
				<th class="base-style transversal">Tipo de Documento</th>
				<th class="base-style transversal">No. Identificación</th>
				<th class="base-style transversal">Lugar de Expedición</th>
				<th class="base-style transversal">Número de Teléfono</th>
				<th class="base-style transversal">Número de Celular</th>
				<th class="base-style transversal">Correo Electrónico</th>
				<th class="base-style transversal">Ciudad de Recidencia</th>
				<th class="base-style transversal">Departamento</th>
				<th class="base-style transversal">Dirección de Domocilio</th>
				<th class="base-style transversal">Nombres Completos</th>
				<th class="base-style transversal">Número de Teléfono</th>
				<th class="base-style transversal">Número Celular</th>
				<th class="base-style transversal">Correo Electrónico</th>
				<th class="base-style transversal">Dirección de Correspondencia</th>
				<th class="base-style transversal">Codigo Postal</th>
				<th class="base-style reto3-4">Certificado de Existencia y Representación Legal (CERL)</th>
				<th class="base-style reto3-4">Régistro Único Tributario (RUT)</th>
				<th class="base-style reto3-4">Cédula de Representante Legal</th>
				<th class="base-style reto3-4">Certificación de Aportes de Seguridad Social</th>
				<th class="base-style reto3-4">Fecha Consulta Centinela</th>
				<th class="base-style reto3-4">Resultados Centinela</th>
				<th class="base-style reto3-4">Fecha de Aceptación Carta de Compromiso</th>
				<th class="base-style reto3-4">Fecha de Aprobación iNNpulsa</th>
				<th class="base-style reto3-4">Nombre del Proveedor</th>
				<th class="base-style reto3-4">Nombre del Servicio</th>
				<th class="base-style reto3-4">Duración Inicial del Servicio</th>
				<th class="base-style reto3-4">Duración Final del Servicio</th>
				<th class="base-style reto3-4">Valor Final del Servcio</th>
				<th class="base-style reto3-4">Aporte Unidad</th>
				<th class="base-style reto3-4">Aporte Empresario</th>
				<th class="base-style reto3-4">Entregables definidos</th>
				<th class="base-style reto3-4">Categoría de Servicio</th>
				<th class="base-style reto3-4">Fecha de Aceptación condiciones del acuerdo Asesor</th>
				<th class="base-style reto3-4">Fecha de Aceptación condiciones del acuerdo Empresario</th>
				<th class="base-style reto3-4">Fecha de Aceptación condiciones del acuerdo iNNpulsa</th>
				<th class="base-style reto3-4">Estado entregables enviados por el Asesor</th>
				<th class="base-style reto3-4">Certificado de Existencia y Represnetación Legal (CERL)</th>
				<th class="base-style reto3-4">Régistro Único Tributario (RUT)</th>
				<th class="base-style reto3-4">Cédula de Representante Legal</th>
				<th class="base-style reto3-4">Certificación Bancaria</th>
				<th class="base-style reto3-4">Certificación de Aportes de Seguridad Social</th>
				<th class="base-style reto3-4">Fecha Consulta Centinela</th>
				<th class="base-style reto3-4">Resultados Centinela</th>
				<th class="base-style reto3-4">Calificación Empresario a Asesor</th>
				<th class="base-style reto3-4">Calificación Asesor a Empresario</th>
				<th class="base-style reto3-4">Recomendaciones / Comentarios de Proveedor Servicios a Reto 4</th>
				<th class="base-style reto3-4">Fecha Radicación Factura</th>
				<th class="base-style reto3-4">Número de Factura o Cuenta de cobro</th>
				<th class="base-style reto3-4">Fecha de Aprobación factura</th>
				<th class="base-style reto3-4">Valor final pagado</th>
				<th class="base-style reto3-4">Recomendaciones / Comentarios de Líder Reto 3 a Reto 4</th>
			</tr>
		</thead>
		<tbody>
		</tbody>
	</table>
@stop
