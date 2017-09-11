@extends('reports.layout')
@section('content')
	<table border="1">
			<tr>
				<th colspan="44">TRANSVERSAL</th>
				<th colspan="16">RETO 1 - RETO 4</th>
				<th colspan="20">RETO 2 - RETO 4</th>
				<th colspan="5">RETO 2 - RETO 3 - RETO 4</th>
				<th>TRANSVERSAL</th>
				<th colspan="36">RETO 3 - RETO 4</th>
				<th colspan="12">RETO 4</th>
			</tr>
			<tr>
				<th rowspan="3">Código Secuencial</th>
				<th rowspan="3">Fecha de Postulación/Registro</th>
				<th rowspan="3">Tienes empresa legalmente constituida (SI/NO)</th>
				<th rowspan="3">Tipo de Postulación (Persona Natural / Persona Jurídica) Proyecto-Empresa</th>
				<th rowspan="3">Nombre proyecto/Empresa</th>
				<th colspan="14">Emprendedor (No tiene empresa legalmente constituida)</th>
				<th colspan="22">Persona Jurídica</th>
				<th rowspan="3">CIIU</th>
				<th rowspan="3">Actividad Económica</th>
				<th rowspan="3">Sector Económico o Industria</th>
				<th rowspan="3">Rango Evaluacion Reto 1</th>
				<th rowspan="3">Puntaje Inicial Reto 1</th>
				<th rowspan="3">Puntaje Criterio 1 Reto 1</th>
				<th rowspan="3">Puntaje Criterio 2 Reto 1</th>
				<th rowspan="3">Puntaje Criterio 3 Reto 1</th>
				<th rowspan="3">Puntaje Criterio 4 Reto 1</th>
				<th rowspan="3">Total Puntaje Final Reto 1</th>
				<th rowspan="3">Rango Inferior Reto 1.2</th>
				<th rowspan="3">Rango Superior Reto 1.2</th>
				<th rowspan="3">Sector Económico o Industria Ajustado por Evaluador</th>
				<th rowspan="3">Observaciones Evaluación Reto 1</th>
				<th rowspan="3">Nombre del Evaluador Reto 1.2</th>
				<th rowspan="3">Fecha de asignación de la postulación al evaluador</th>
				<th rowspan="3">Fecha Evaluación Reto 1.2</th>
				<th rowspan="3">Fecha de Notificación</th>
				<th rowspan="3">Fecha y hora de emisión del reporte</th>
				<th rowspan="3">Experto 1. Inversionista</th>
				<th rowspan="3">Fecha del Conversatorio Experto 1</th>
				<th rowspan="3">Experto 2. Desarrollo de Negocios</th>
				<th rowspan="3">Fecha del Conversatorio Experto 2</th>
				<th rowspan="3">Experto 3. Experto Sectorial</th>
				<th rowspan="3">Fecha del Conversatorio Experto 3</th>
				<th rowspan="3">Puntaje Criterio 1 Reto 2</th>
				<th rowspan="3">Puntaje Criterio 2 Reto 2</th>
				<th rowspan="3">Puntaje Criterio 3 Reto 2</th>
				<th rowspan="3">Puntaje Criterio 4 Reto 2</th>
				<th rowspan="3">Puntaje Final Reto 2</th>
				<th rowspan="3">Recomendaciones / Comentarios de Líder Reto 2 a Reto 4</th>
				<th rowspan="3">Fecha Notificación Reto 2</th>
				<th rowspan="3">Número de Notificación</th>
				<th rowspan="3">Recomendación 1</th>
				<th rowspan="3">Recomendación 2</th>
				<th rowspan="3">Recomendación 3</th>
				<th rowspan="3">Recomendación 4</th>
				<th rowspan="3">Recomendación 5</th>
				<th rowspan="3">Recomendación 6</th>
				<th rowspan="3">Valor de la Llave en Números</th>
				<th rowspan="3">Valor de la Llave en Letras</th>
				<th rowspan="3">Categoría de Servicio  1</th>
				<th rowspan="3">Categoría de Servicio  2</th>
				<th rowspan="3">Categoría de Servicio  3</th>
				<th rowspan="3">Estado del Empresario</th>
				<th colspan="8">Empresario</th>
				<th colspan="12">Empresario y Asesor</th>
				<th colspan="16">Asesor de Servicio</th>
				<th rowspan="3">¿Cómo genera ingresos tu empresa o negocio?</th>
				<th rowspan="3">Describe tu producto (bien o servicio) innovador</th>
				<th rowspan="3">¿Qué problema o necesidad del mercado resuelve tu producto (bien o servicio) innovador?</th>
				<th rowspan="3">¿Cómo resuelve ese problema tu producto (bien o servicio) innovador? ¿Qué es lo innovador de tu producto (bien o servicio) ¿qué tiene de diferente con respecto a otros productos que resuelven el mismo problema o necesidad)?</th>
				<th rowspan="3">¿Cuál es el perfil de tu cliente?</th>
				<th rowspan="3">¿Cuál es el tamaño de mercado al que puede llegar tu producto (bien o servicio)? ¿Cuántos clientes, cuánto dinero, eso representa qué porcentaje del total?</th>
				<th rowspan="3">¿La empresa tiene intenciones de expandirse a otros mercados fuera de su mercado actual ? Describe.</th>
				<th rowspan="3">¿Qué haces mejor que tu competencia? ¿Qué distingue a tu empresa frente a la competencia? ¿Quiénes son tus competidores?</th>
				<th rowspan="3">¿Cuáles son los principales retos que tu empresa enfrentará en los próximos 5 años? ¿Cómo te estás preparando?</th>
				<th rowspan="3">Indica las ventas registradas de tu empresa o negocio en pesos colombianos del año en curso</th>
				<th rowspan="3">Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador) en pesos colombianos del año en curso</th>
				<th rowspan="3">Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador)  en pesos colombianos en el año 2015</th>
			</tr>
			<tr>
				<th rowspan="2">Género</th>
				<th rowspan="2">Nombres</th>
				<th rowspan="2">Primer Apellido</th>
				<th rowspan="2">Segundo Apellido</th>
				<th rowspan="2">Tipo de Documento</th>
				<th rowspan="2">No. Identificación</th>
				<th rowspan="2">Lugar de Expedición</th>
				<th rowspan="2">Número de Teléfono</th>
				<th rowspan="2">Número de Celular</th>
				<th rowspan="2">Correo Electrónico</th>
				<th rowspan="2">Ciudad de Residencia</th>
				<th rowspan="2">Departamento</th>
				<th rowspan="2">Dirección de Correspondencia</th>
				<th rowspan="2">Código Postal</th>
				<th colspan="12">Datos de Representante Legal</th>
				<th colspan="8">Datos de Contacto</th>
				<th rowspan="3">NIT</th>
				<th rowspan="3">Razón Social</th>
				<th colspan="8">Vinculación de Clientes</th>
				<th colspan="12">Acuerdos de Negociación</th>
				<th colspan="16">Pago del Servicio</th>
			</tr>
			<tr>
				<th>Género</th>
				<th>Nombres Completos</th>
				<th>Apellidos Completos</th>
				<th>Tipo de Documento</th>
				<th>No. Identificación</th>
				<th>Lugar de Expedición</th>
				<th>Número de Teléfono</th>
				<th>Número de Celular</th>
				<th>Correo Electrónico</th>
				<th>Ciudad de Residencia</th>
				<th>Departamento</th>
				<th>Dirección de Domicilio</th>
				<th>Nombres</th>
				<th>Primer Apellido</th>
				<th>Segundo Apellido</th>
				<th>Número de Teléfono</th>
				<th>Número Celular</th>
				<th>Correo Electrónico</th>
				<th>Dirección de Correspondencia</th>
				<th>Codigo Postal</th>
				<th>Certificado de Existencia y Representación Legal (CERL)</th>
				<th>Régistro Único Tributario (RUT)</th>
				<th>Cédula de Representante Legal</th>
				<th>Certificación de Aportes de Seguridad Social</th>
				<th>Fecha Consulta Centinela</th>
				<th>Resultados Centinela</th>
				<th>Fecha de Aceptación Carta de Compromiso</th>
				<th>Fecha de Aprobación iNNpulsa</th>
				<th>Nombre del Proveedor</th>
				<th>Nombre del Servicio</th>
				<th>Duración Inicial del Servicio</th>
				<th>Duración Final del Servicio</th>
				<th>Valor Final del Servcio</th>
				<th>Aporte Unidad</th>
				<th>Aporte Empresario</th>
				<th>Entregables definidos</th>
				<th>Categoría de Servicio</th>
				<th>Fecha de Aceptación condiciones del acuerdo Asesor</th>
				<th>Fecha de Aceptación condiciones del acuerdo Empresario</th>
				<th>Fecha de Aceptación condiciones del acuerdo iNNpulsa</th>
				<th>Estado entregables enviados por el Asesor</th>
				<th>Certificado de Existencia y Represenetación Legal (CERL)</th>
				<th>Régistro Único Tributario (RUT)</th>
				<th>Cédula de Representante Legal</th>
				<th>Certificación de Aportes de Seguridad Social</th>
				<th>Certificación Bancaria</th>
				<th>Fecha Consulta Centinela</th>
				<th>Resultados Centinela</th>
				<th>Calificación Empresario a Asesor</th>
				<th>Calificación Asesor a Empresario</th>
				<th>Recomendaciones / Comentarios de Proveedor Servicios a Reto 4</th>
				<th>Fecha Radicación Factura</th>
				<th>Número de Factura o Cuenta de cobro</th>
				<th>Fecha de Aprobación factura</th>
				<th>Valor final pagado</th>
				<th>Recomendaciones / Comentarios de Líder Reto 3 a Reto 4</th>
			</tr>
		<tbody>
			@foreach ($data as $value)
				<tr>
					<td>{{ $value->numero_registro_convocatoria }}</td>
					<td>{{ $value->fecha_registro_convocatoria }}</td>
					<td>{{ $value->empresa_constituida }}</td>
					<td>{{ $value->nombre_clase_emprendimiento }}</td>
					<td>{{ $value->nombre_proyecto }}</td>
					<td>{{ isset(App\Models\Seguridad\Usuario::$gender[$value->genero_persona]) ? App\Models\Seguridad\Usuario::$gender[$value->genero_persona]: '' }}</td>
					<td>{{ $value->nombre_usuario }}</td>
					<td>{{ $value->primer_apellido_persona }}</td>
					<td>{{ $value->segundo_apellido_persona }}</td>
					<td>{{ $value->tipo_documento }}</td>
					<td>{{ $value->numero_documento }}</td>
					<td>{{ $value->lugar_expedicion_documento }}</td>
					<td>{{ $value->telefono_usuario }}</td>
					<td>{{ $value->movil_usuario }}</td>
					<td>{{ $value->correo_electronico }}</td>
					<td>{{ $value->ciudad_usuario }}</td>
					<td>{{ $value->departamento_usuario }}</td>
					<td>{{ $value->direccion_usuario }}</td>
					<td>{{ $value->codigo_postal_usuario }}</td>
					{{-- TRANSVERSAL --}}
					<td></td>
					<td>{{ $value->nombre_representante_legal }}</td>
					<td>{{ $value->apellidos_representante_legal }}</td>
					<td></td>
					<td>{{ $value->identificacion_rep_legal }}</td>
					<td>{{ $value->ciudad_expedicion_epresentante }}</td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td>{{ $value->nombre_usuario }}</td>
					<td>{{ $value->primer_apellido_persona }}</td>
					<td>{{ $value->segundo_apellido_persona }}</td>
					<td>{{ $value->telefono_usuario }}</td>
					<td>{{ $value->movil_usuario }}</td>
					<td>{{ $value->correo_electronico }}</td>
					<td>{{ $value->direccion_usuario }}</td>
					<td>{{ $value->codigo_postal_usuario }}</td>
					<td>{{ $value->identificacion_usuario }}</td>
					<td>{{ $value->nombre_proyecto }}</td>
					<td>{{ $value->ciiu }}</td>
					<td>{{ $value->actividad_economica }}</td>
					<td>{{ $value->nombre_categoria_proyecto }}</td>
					{{-- RETO 1 - RETO 4 --}}
					<td>{{ $value->rango_reto1 }}</td>
					<td>{{ $value->puntaje_total_encuesta }}</td>
					<td>{{ $value->average_differential }}</td>
					<td>{{ $value->average_commercial }}</td>
					<td>{{ $value->validation_commercial }}</td>
					<td>{{ $value->average_work_team }}</td>
					<td>{{ $value->puntaje_total_eval_emprendi }}</td>
					<td>{{ $value->rango_inferior_reto12 }}</td>
					<td>{{ $value->rango_superior_reto12 }}</td>
					<td>{{ $value->nombre_categoria_proyecto_evaluador }}</td>
					<td>{{ $value->comentario_resultado_evaluacion }}</td>
					<td>{{ $value->nombre_evaluador }}</td>
					<td>{{ $value->fecha_asignacion_jurado }}</td>
					<td>{{ $value->fecha_resultado_evaluacion }}</td>
					<td>{{ $value->notificacion_cambio_registro_fase }}</td>
					<td>{{ date('Y-m-d H:h:s') }}</td>
					{{-- RETO 2 - RETO 4 --}}
					<td></td>
					<td>{{ $value->jurado1_reto2_fecha }}</td>
					<td></td>
					<td>{{ $value->jurado2_reto2_fecha }}</td>
					<td></td>
					<td>{{ $value->jurado3_reto2_fecha }}</td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td>{{ $value->observaciones_registro_fase_usuario }}</td>
					<td>{{ $value->notificacion_cambio_registro_fase2 }}</td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td>{{ (!empty($value->llaves_de_acceso) && $value->llaves_de_acceso > 0) ? $value->llaves_de_acceso : '' }}</td>
					<td>{{ (!empty($value->llaves_de_acceso) && $value->llaves_de_acceso > 0) ? NumeroALetras::convertir($value->llaves_de_acceso) : '' }}</td>
					<td></td>
					<td></td>
					<td></td>
					{{-- TRANSVERSAL --}}
					<td></td>
					{{-- RETO 3 - RETO 4 --}}
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					{{-- RETO 4 --}}
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
					<td></td>
				</tr>
			@endforeach
		</tbody>
	</table>
@stop
