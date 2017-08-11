<?php

namespace App\Http\Controllers\Reportes;
use Illuminate\Http\Request;
use App\Http\Requests;
use App\Http\Controllers\Controller;
use App\Models\Core\Estado, App\Models\Core\Ciudad, App\Models\Core\RegistroFaseUsuario, App\Models\Core\RegistroConvocatoria, App\Models\Seguridad\Usuario, App\Models\Core\AsignacionJurado;
use DB, Excel, View;

class MonitoreoController extends Controller
{
	/**
	 * Display a listing of the resource.
	 *
	 * @return \Illuminate\Http\Response
	 */
	public function index()
	{
		return view('reports.program.monitoreo.index');
	}

	/**
	 * Show the form for creating a new resource.
	 *
	 * @return \Illuminate\Http\Response
	 */
	public function create()
	{
		//
	}

	/**
	 * Store a newly created resource in storage.
	 *
	 * @param  \Illuminate\Http\Request  $request
	 * @return \Illuminate\Http\Response
	 */
	public function store(Request $request)
	{
		// $header = [];
		// $header[] = 'Código Secuencial';
		// $header[] = 'Fecha de Postulación/Registro';
		// $header[] = 'Tienes empresa legalmente constituida (SI/NO)';
		// $header[] = 'Tipo de Postulación (Persona Natural / Persona Jurídica) Proyecto-Empresa';
		// $header[] = 'Nombre proyecto/Empresa';
		// $header[] = 'Género';
		// $header[] = 'Primer Nombre (campo obligatorio)';
		// $header[] = 'Segundo Nombre';
		// $header[] = 'Apellidos Completos (campo obligatorio)';
		// $header[] = 'Tipo de Documento';
		// $header[] = 'No. Identificación';
		// $header[] = 'Lugar de Expedición';
		// $header[] = 'Número de Teléfono';
		// $header[] = 'Número de Celular';
		// $header[] = 'Correo Electrónico';
		// $header[] = 'Ciudad de residencia';
		// $header[] = 'Departamento';
		// $header[] = 'Dirección de Correspondencia';
		// $header[] = 'Código Postal';
		// $header[] = 'Género';
		// $header[] = 'Primer Nombre (campo obligatorio)';
		// $header[] = 'Segundo Nombre';
		// $header[] = 'Apellidos Completos (campo obligatorio)';
		// $header[] = 'Tipo de Documento';
		// $header[] = 'No. Identificación';
		// $header[] = 'Lugar de Expedición';
		// $header[] = 'Número de Teléfono';
		// $header[] = 'Número de Celular';
		// $header[] = 'Correo Electrónico';
		// $header[] = 'Ciudad de residencia';
		// $header[] = 'Departamento';
		// $header[] = 'Dirección de Domicilio';
		// $header[] = 'Nombres Completos';
		// $header[] = 'Número de Teléfono';
		// $header[] = 'Número Celular';
		// $header[] = 'Correo electrónico';
		// $header[] = 'Dirección de Correspondencia';
		// $header[] = 'Código Postal';
		// $header[] = 'NIT';
		// $header[] = 'Razón Social';
		// $header[] = 'CIIU';
		// $header[] = 'Actividad Económica';
		// $header[] = 'Sector Económico o Industria';
		// $header[] = 'Fecha de asignación de la postulación al evaluador';
		// $header[] = 'Puntaje Inicial Reto 1';
		// $header[] = 'Puntaje Criterio 1 Reto 1';
		// $header[] = 'Puntaje Criterio 2 Reto 1';
		// $header[] = 'Puntaje Criterio 3 Reto 1';
		// $header[] = 'Puntaje Criterio 4 Reto 1';
		// $header[] = 'Total Puntaje Final Reto 1';
		// $header[] = 'Sector Económico o Industria Ajustado por Evaluador';
		// $header[] = 'Observaciones Evaluación Reto 1';
		// $header[] = 'Nombre del Evaluador Reto 1.2';
		// $header[] = 'Fecha Evaluación Reto 1.2';
		// $header[] = 'Fecha de asignación de la postulación al evaluador';
		// $header[] = 'Fecha de Notificación';
		// $header[] = 'Valor de la Llave en Números';
		// $header[] = 'Fecha y hora de emisión del reporte';
		// $header[] = 'Fecha del Conversatorio Experto 1';
		// $header[] = 'Fecha del Conversatorio Experto 2';
		// $header[] = 'Fecha del Conversatorio Experto 3';
		// $header[] = 'Hora de Inicio del conversatorio';
		// $header[] = 'Experto 1. Inversionista';
		// $header[] = 'Experto 2. Desarrollo de Negocios';
		// $header[] = 'Experto 3. Experto Sectorial';
		// $header[] = 'Puntaje Criterio 1 Reto 2';
		// $header[] = 'Puntaje Criterio 2 Reto 2';
		// $header[] = 'Puntaje Criterio 3 Reto 2';
		// $header[] = 'Puntaje Criterio 4 Reto 2';
		// $header[] = 'Puntaje Final Reto 2';
		// $header[] = 'Recomendaciones / Comentarios de Líder Reto 2 a Reto 4';
		// $header[] = 'Fecha Notificación Reto 2';
		// $header[] = 'Número de Notificación';
		// $header[] = 'Recomendación 1';
		// $header[] = 'Recomendación 2';
		// $header[] = 'Recomendación 3';
		// $header[] = 'Recomendación 4';
		// $header[] = 'Recomendación 5';
		// $header[] = 'Recomendación 6';
		// $header[] = 'Valor de la Llave en Letras';
		// $header[] = 'Categoría de Servicio  1';
		// $header[] = 'Categoría de Servicio  2';
		// $header[] = 'Categoría de Servicio  3';
		// $header[] = 'Estado del Empresario';
		// $header[] = 'Certificado de Existencia y Representación Legal (CERL)';
		// $header[] = 'Régistro Único Tributario (RUT)';
		// $header[] = 'Cédula de Representante Legal';
		// $header[] = 'Certificación de Aportes de Seguridad Social';
		// $header[] = 'Fecha Consulta Centinela';
		// $header[] = 'Resultados Centinela';
		// $header[] = 'Fecha de Aceptación Carta de Compromiso';
		// $header[] = 'Fecha de Aprobación iNNpulsa';
		// $header[] = 'Nombre del Proveedor';
		// $header[] = 'Fecha de Aprobación iNNpulsa';
		// $header[] = 'Nombre del Servicio';
		// $header[] = 'Duración Inicial del Servicio';
		// $header[] = 'Duración Final del Servicio';
		// $header[] = 'Valor Final del Servcio';
		// $header[] = 'Aporte Unidad';
		// $header[] = 'Aporte Empresario';
		// $header[] = 'Entregables definidos';
		// $header[] = 'Categoría de Servicio';
		// $header[] = 'Fecha de Aceptación condiciones del acuerdo Asesor';
		// $header[] = 'Fecha de Aceptación condiciones del acuerdo Empresario';
		// $header[] = 'Fecha de Aceptación condiciones del acuerdo iNNpulsa';
		// $header[] = 'Estado entregables enviados por el Asesor';
		// $header[] = 'Certificado de Existencia y Represnetación Legal (CERL)';
		// $header[] = 'Régistro Único Tributario (RUT)';
		// $header[] = 'Cédula de Representante Legal';
		// $header[] = 'Certificación de Aportes de Seguridad Social';
		// $header[] = 'Certificación Bancaria';
		// $header[] = 'Fecha Consulta Centinela';
		// $header[] = 'Resultados Centinela';
		// $header[] = 'Calificación Empresario a Asesor';
		// $header[] = 'Calificación Asesor a Empresario';
		// $header[] = 'Recomendaciones / Comentarios de Proveedor Servicios a Reto 4';
		// $header[] = 'Fecha Radicación Factura';
		// $header[] = 'Número de Factura o Cuenta de cobro';
		// $header[] = 'Fecha de Aprobación factura';
		// $header[] = 'Valor final pagado';
		// $header[] = 'Recomendaciones / Comentarios de Líder Reto 3 a Reto 4';
		// $header[] = '¿Cómo genera ingresos tu empresa o negocio?';
		// $header[] = 'Describe tu producto (bien o servicio) innovador';
		// $header[] = '¿Qué problema o necesidad del mercado resuelve tu producto (bien o servicio) innovador?';
		// $header[] = '¿Cómo resuelve ese problema tu producto (bien o servicio) innovador? ¿Qué es lo innovador de tu producto (bien o servicio) ¿qué tiene de diferente con respecto a otros productos que resuelven el mismo problema o necesidad)?';
		// $header[] = '¿Cuál es el perfil de tu cliente?';
		// $header[] = '¿Cuál es el tamaño de mercado al que puede llegar tu producto (bien o servicio)? ¿Cuántos clientes, cuánto dinero, eso representa qué porcentaje del total?';
		// $header[] = '¿La empresa tiene intenciones de expandirse a otros mercados fuera de su mercado actual ? Describe.';
		// $header[] = '¿Qué haces mejor que tu competencia? ¿Qué distingue a tu empresa frente a la competencia? ¿Quiénes son tus competidores?';
		// $header[] = '¿Cuáles son los principales retos que tu empresa enfrentará en los próximos 5 años? ¿Cómo te estás preparando?';
		// $header[] = 'Indica las ventas registradas de tu empresa o negocio en pesos colombianos del año en curso';
		// $header[] = 'Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador) en pesos colombianos del año en curso';
		// $header[] = 'Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador)  en pesos colombianos en el año 2015';
		// $header[] = 'POR FAVOR INCLUIR TODOS LOS CAMPOS DEL NUEVO FORMULARIO';

		$query = RegistroConvocatoria::query();
		$query->select('registro_convocatoria.numero_registro_convocatoria', 'rfu_reto2.codigo_registro_fase_usuario as crfu_reto2', 'rfu_reto2.valor_asignacion_rfu as llaves_de_acceso', 'fecha_registro_convocatoria', 'ue.nombre_usuario as nombre_proyecto', 'uo.nombre_usuario', 'persona.genero_persona', 'ue.identificacion_usuario', 'uo.correo_electronico', 'persona.primer_apellido_persona', 'persona.segundo_apellido_persona', 'categoria_proyecto.nombre_categoria_proyecto', 'ce.nombre_categoria_proyecto as nombre_categoria_proyecto_evaluador', 'usuario_encuesta.puntaje_total_encuesta', 'resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi', 'resultado_evaluacion_emprendimiento.comentario_resultado_evaluacion', 'resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion', 'asignacion_jurado.fecha_asignacion_jurado', 'rfu_reto1.rango_inferior_eval_fase as rango_reto1', 'rfu_reto12.rango_inferior_eval_fase as rango_inferior_reto12', 'rfu_reto12.rango_superior_eval_fase as rango_superior_reto12',
		DB::raw("(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN rfu_reto12.notificacion_cambio_registro_fase ELSE rfu_reto1.notificacion_cambio_registro_fase END) as notificacion_cambio_registro_fase"), 'rfu_reto2.notificacion_cambio_registro_fase as notificacion_cambio_registro_fase2', 'rfu_reto2.observaciones_registro_fase_usuario', 'nombre_clase_emprendimiento',
		DB::raw("trim(initcap(distrito_ciudad)) as departamento_usuario"),
		DB::raw("trim(initcap(nombre_ciudad)) as ciudad_usuario"),
		DB::raw("(uev.nombre_usuario || ' ' || COALESCE(puev.primer_apellido_persona, '') || ' ' || COALESCE(puev.segundo_apellido_persona, '')) as nombre_evaluador"),

		DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1913 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as empresa_constituida"),
		DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1222 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as tipo_documento"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1223 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as numero_documento"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1225 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as telefono_usuario"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1226 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as movil_usuario"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1928 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as direccion_usuario"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1929 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as codigo_postal_usuario"),

		DB::raw("(SELECT nombre_ciudad FROM core.respuesta_encuesta as pgencu JOIN core.ciudad ON codigo_ciudad = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 1954 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as lugar_expedicion_documento")

		// DB::raw("
		// (
		// 	SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / 2 ), 2)
		// 		FROM (
		// 			SELECT codigo_grupo_item_eval,
		// 			SUM( COALESCE(puntaje_resul_eval_empren, 0) ) AS evaluacion,
		// 			(
		// 				SELECT SUM(puntaje_respuesta_encuesta)
		// 				FROM core.respuesta_encuesta
		// 				INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
		// 				WHERE pregunta_encuesta.codigo_encuesta = 49
		// 				AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
		// 				AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1249, 1246, 1247)
		// 				AND respuesta_encuesta.codigo_estado = 8
		// 			) AS scoring

		// 			FROM core.item_evaluacion_emprendimiento
		// 			LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
		// 			LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
  //                   LEFT JOIN core.asignacion_jurado ON resultado_evaluacion_emprendimiento.codigo_asignacion_jurado = asignacion_jurado.codigo_asignacion_jurado

		// 			WHERE
		// 			item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND codigo_grupo_item_eval = 1
		// 			AND (asignacion_jurado.codigo_registro_fase_usuario = rfu_reto12.codigo_registro_fase_usuario OR asignacion_jurado.codigo_registro_fase_usuario IS NULL)

		// 			GROUP BY codigo_grupo_item_eval
		// 			ORDER BY codigo_grupo_item_eval
		// 		) as t
		// 	) as average_differential"
		// ),
		// DB::raw("
		// (
		// 	SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / 2 ), 2)
		// 		FROM (
		// 			SELECT codigo_grupo_item_eval,
		// 			SUM( COALESCE(puntaje_resul_eval_empren, 0) ) AS evaluacion,
		// 			(
		// 				( SELECT
		// 					SUM((CASE pregunta_encuesta.codigo_pregunta_encuesta
		// 						WHEN 1395
		// 						THEN (
		// 							(CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
		// 								THEN ( CASE
		// 									WHEN (
		// 										(SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
		// 											FROM core.respuesta_encuesta as r1260
		// 											WHERE r1260.codigo_usuario_encuesta = respuesta_encuesta.codigo_usuario_encuesta
		// 											AND r1260.codigo_pregunta_encuesta = 1260
		// 										) >= 300000
		// 									)
		// 								THEN 7.5 ELSE -7.5 END)
		// 							ELSE 0 END)
		// 						)
		// 						ELSE puntaje_respuesta_encuesta
		// 					END))
		// 				FROM core.respuesta_encuesta
		// 				INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
		// 				WHERE pregunta_encuesta.codigo_encuesta = 49 AND respuesta_encuesta.codigo_estado = 8
		// 				AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
		// 				AND pregunta_encuesta.codigo_pregunta_encuesta IN (1395, 1252, 1253, 1248) )

		// 			) AS scoring

		// 			FROM core.item_evaluacion_emprendimiento
		// 			LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
		// 			LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
  //                   LEFT JOIN core.asignacion_jurado ON resultado_evaluacion_emprendimiento.codigo_asignacion_jurado = asignacion_jurado.codigo_asignacion_jurado

		// 			WHERE
		// 			item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND codigo_grupo_item_eval = 2
		// 			AND (asignacion_jurado.codigo_registro_fase_usuario = rfu_reto12.codigo_registro_fase_usuario OR asignacion_jurado.codigo_registro_fase_usuario IS NULL)

		// 			GROUP BY codigo_grupo_item_eval
		// 			ORDER BY codigo_grupo_item_eval
		// 		) as t
		// 	) as average_commercial"
		// ),
		// DB::raw("( SELECT SUM(puntaje_respuesta_encuesta)
		// 		FROM core.respuesta_encuesta
		// 		INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
		// 		WHERE pregunta_encuesta.codigo_encuesta = 49 AND respuesta_encuesta.codigo_estado = 8
		// 		AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
		// 		AND pregunta_encuesta.codigo_pregunta_encuesta IN (1254, 1395, 1256) ) as validation_commercial"),
		// DB::raw("( SELECT SUM(puntaje_respuesta_encuesta)
		// 		FROM core.respuesta_encuesta
		// 		INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
		// 		WHERE pregunta_encuesta.codigo_encuesta = 49 AND respuesta_encuesta.codigo_estado = 8
		// 		AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
		// 		AND pregunta_encuesta.codigo_pregunta_encuesta IN (1250, 1251) ) as average_work_team"),
		// 'resultado_evaluacion_emprendimiento.comentario_resultado_evaluacion',
		// DB::raw("(CASE uev.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN uev.nombre_usuario || ' ' || COALESCE(puev.primer_apellido_persona, '') || ' ' || COALESCE(puev.segundo_apellido_persona, '') ELSE uev.nombre_usuario END) as nombre_evaluador"),
		// DB::raw("(asignacion_jurado.fecha_asignacion_jurado || ' ' || asignacion_jurado.hora_asignacion_jurado) as fecha_asignacion_jurado"),
		// DB::raw("(resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion || ' ' || resultado_evaluacion_emprendimiento.hora_resultado_evaluacion) as fecha_resultado_evaluacion"),
		// DB::raw("COALESCE(rfu_reto12.notificacion_cambio_registro_fase, rfu_reto1.notificacion_cambio_registro_fase) as notificacion_cambio_registro_fase"),
		// 'rfu_reto2.notificacion_cambio_registro_fase as notificacion_cambio_registro_fase2'
		);

		$query->join('seguridad.usuario as ue', 'registro_convocatoria.codigo_usuario', '=', 'ue.codigo_usuario');
		$query->join('core.entidad', 'ue.codigo_usuario', '=', 'entidad.codigo_usuario');
		$query->join('seguridad.usuario as uo', 'entidad.seg_codigo_usuario', '=', 'uo.codigo_usuario');
		$query->join('core.persona', 'uo.codigo_usuario', '=', 'persona.codigo_usuario');
		$query->join('core.ciudad', 'uo.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
		$query->join('core.usuario_institucion', function($join) {
			$join->on('usuario_institucion.codigo_usuario', '=', 'ue.codigo_usuario')
				->where('usuario_institucion.codigo_institucion', '=', 51);
		});
		$query->join('core.clase_emprendimiento_insti', 'entidad.codigo_clase_empre_insti', '=', 'clase_emprendimiento_insti.codigo_clase_empre_insti');
		$query->join('core.clase_emprendimiento', 'clase_emprendimiento_insti.codigo_clase_emprendimiento', '=', 'clase_emprendimiento.codigo_clase_emprendimiento');

		$query->join('core.dato_entidad', 'usuario_institucion.codigo_usuario_institucion', '=', 'dato_entidad.codigo_usuario_institucion');
		$query->join('core.categoria_proyecto', 'dato_entidad.codigo_categoria_proyecto', '=', 'categoria_proyecto.codigo_categoria_proyecto');
		$query->leftJoin('core.categoria_proyecto as ce', 'dato_entidad.cor_codigo_categoria_proyecto', '=', 'ce.codigo_categoria_proyecto');
		$query->join('core.usuario_encuesta', 'registro_convocatoria.codigo_usuario_encuesta', '=', 'usuario_encuesta.codigo_usuario_encuesta');

		// Reto1
		$query->join('core.registro_fase_usuario as rfu_reto1', function($join){
			$join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto1.codigo_registro_convocatoria')
				->where('rfu_reto1.codigo_fase', '=', 134);
		});

		// Reto1.2
		$query->leftJoin('core.registro_fase_usuario as rfu_reto12', function($join){
			$join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto12.codigo_registro_convocatoria')
				->where('rfu_reto12.codigo_fase', '=', 150);
		});
		$query->leftJoin('core.asignacion_jurado', function($join) {
			$join->on('rfu_reto12.codigo_registro_fase_usuario', '=', 'asignacion_jurado.codigo_registro_fase_usuario')
				->where('asignacion_jurado.codigo_estado', '!=', Estado::getState('removed'));
		});
		$query->leftJoin('core.resultado_evaluacion_emprendimiento', 'asignacion_jurado.codigo_asignacion_jurado', '=', 'resultado_evaluacion_emprendimiento.codigo_asignacion_jurado');
		$query->leftJoin('seguridad.usuario as uev', 'asignacion_jurado.codigo_usuario', '=', 'uev.codigo_usuario');
		$query->leftJoin('core.persona as puev', 'uev.codigo_usuario', '=', 'puev.codigo_usuario');

		// Reto 2
		$query->leftJoin('core.registro_fase_usuario as rfu_reto2', function($join){
			$join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto2.codigo_registro_convocatoria')
				->where('rfu_reto2.codigo_fase', '=', 137);
		});

		$query->whereIn('registro_convocatoria.numero_registro_convocatoria', [23, 1695]);
		$query->where('registro_convocatoria.codigo_convocatoria', '=', 113);
		$query->orderBy('fecha_registro_convocatoria','asc');
		$query->orderBy('hora_registro_convocatoria','asc');
		$data = $query->get();

		// Reto 2
		$query = AsignacionJurado::query();
		$query->select('asignacion_jurado.fecha_evaluacion_jurado', 'arfu_reto2.codigo_registro_fase_usuario', DB::raw("(CASE uaj.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN uaj.nombre_usuario || ' ' || COALESCE(paj.primer_apellido_persona, '') || ' ' || COALESCE(paj.segundo_apellido_persona, '') ELSE uaj.nombre_usuario END) as nombre_jurado"));
		$query->join('core.registro_fase_usuario as arfu_reto2', function($join) {
			$join->on('asignacion_jurado.codigo_registro_fase_usuario', '=', 'arfu_reto2.codigo_registro_fase_usuario');
			$join->where('arfu_reto2.codigo_fase', '=', 137);
		});

		$query->join('seguridad.usuario as uaj', 'asignacion_jurado.codigo_usuario', '=', 'uaj.codigo_usuario');
		$query->join('core.persona as paj', 'asignacion_jurado.codigo_usuario', '=', 'paj.codigo_usuario');
		$query->whereIn('asignacion_jurado.codigo_estado', [Estado::getState('evaluated'), Estado::getState('active')]);
		$datareto2 = $query->get();

		$datos = collect([]);
		// foreach ($data as $value) {
		// 	unset($record);
		// 	$record[] = $value->numero_registro_convocatoria;
		// 	$record[] = $value->fecha_registro_convocatoria;
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = $value->nombre_proyecto;
		// 	$record[] = isset(Usuario::$gender[$value->genero_persona]) ? Usuario::$gender[$value->genero_persona]: '';
		// 	$record[] = $value->nombre_usuario;
		// 	$record[] = '';
		// 	$record[] = $value->apellido_persona;
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = $value->telefono_usuario;
		// 	$record[] = $value->movil_usuario;
		// 	$record[] = $value->correo_electronico;
		// 	$record[] = $value->ciudad;
		// 	$record[] = $value->departamento;
		// 	$record[] = $value->direccion_usuario;
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = $value->identificacion_usuario;
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = $value->nombre_categoria_proyecto;
		// 	$record[] = '';
		// 	$record[] = $value->puntaje_total_encuesta;
		// 	$record[] = $value->average_differential;
		// 	$record[] = $value->average_commercial;
		// 	$record[] = $value->validation_commercial;
		// 	$record[] = $value->average_work_team;
		// 	$record[] = $value->puntaje_total_eval_emprendi;
		// 	$record[] = '';
		// 	$record[] = $value->comentario_resultado_evaluacion;
		// 	$record[] = $value->nombre_evaluador;
		// 	$record[] = $value->fecha_resultado_evaluacion;
		// 	$record[] = $value->fecha_asignacion_jurado;
		// 	$record[] = $value->notificacion_cambio_registro_fase;
		// 	$record[] = $value->llaves_de_acceso;
		// 	$record[] = '';

		// 	unset($reto2);
		// 	if(isset($value->crfu_reto2) && !is_null($value->crfu_reto2)) {
		// 		$reto2 = $datareto2->where('codigo_registro_fase_usuario', $value->crfu_reto2);
		// 		if($reto2->count() > 0) {
		// 			foreach (array_pluck($reto2, 'fecha_evaluacion_jurado') as $itemreto2) {
		// 				$record[] = $itemreto2;
		// 			}

		// 			$record[] = '';

		// 			foreach(array_pluck($reto2, 'nombre_jurado') as $itemreto2){
		// 				$record[] = $itemreto2;
		// 			}
		// 		}
		// 	}

		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = '';
		// 	$record[] = $value->notificacion_cambio_registro_fase2;
		// 	$datos[] = $record;
		// }

		return view('reports.program.monitoreo.report', compact('data'));

		Excel::create(sprintf('%s_%s_%s', 'reporte_unico', date('Y_m_d'), date('H_m_s')), function($excel) use($data) {
			$excel->sheet('Monitoreo reto 1.2', function($sheet) use ($data) {
				$sheet->loadView('reports.program.monitoreo.report', compact('data'));
			});
		})->download('xlsx');
	}

	/**
	 * Display the specified resource.
	 *
	 * @param  int  $id
	 * @return \Illuminate\Http\Response
	 */
	public function show($id)
	{
		//
	}

	/**
	 * Show the form for editing the specified resource.
	 *
	 * @param  int  $id
	 * @return \Illuminate\Http\Response
	 */
	public function edit($id)
	{
		//
	}

	/**
	 * Update the specified resource in storage.
	 *
	 * @param  \Illuminate\Http\Request  $request
	 * @param  int  $id
	 * @return \Illuminate\Http\Response
	 */
	public function update(Request $request, $id)
	{
		//
	}

	/**
	 * Remove the specified resource from storage.
	 *
	 * @param  int  $id
	 * @return \Illuminate\Http\Response
	 */
	public function destroy($id)
	{
		//
	}
}
