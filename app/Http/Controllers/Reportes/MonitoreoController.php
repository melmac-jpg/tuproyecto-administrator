<?php

namespace App\Http\Controllers\Reportes;
use Illuminate\Http\Request;
use App\Http\Requests;
use App\Http\Controllers\Controller;
use App\Models\Core\Estado, App\Models\Core\Ciudad, App\Models\Core\RegistroFaseUsuario, App\Models\Core\RegistroConvocatoria, App\Models\Seguridad\Usuario, App\Models\Core\AsignacionJurado;
use DB, Excel, View, NumeroALetras;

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
		$query = RegistroConvocatoria::query();
		$query->select('registro_convocatoria.numero_registro_convocatoria', 'rfu_reto2.codigo_registro_fase_usuario as crfu_reto2', 'rfu_reto2.valor_asignacion_rfu as llaves_de_acceso', 'fecha_registro_convocatoria', 'ue.nombre_usuario as nombre_proyecto', 'uo.nombre_usuario', 'persona.genero_persona', 'ue.identificacion_usuario', 'uo.correo_electronico', 'persona.primer_apellido_persona', 'persona.segundo_apellido_persona', 'categoria_proyecto.nombre_categoria_proyecto', 'ce.nombre_categoria_proyecto as nombre_categoria_proyecto_evaluador', 'usuario_encuesta.puntaje_total_encuesta', 'resultado_evaluacion_emprendimiento.puntaje_total_eval_emprendi', 'resultado_evaluacion_emprendimiento.comentario_resultado_evaluacion', 'resultado_evaluacion_emprendimiento.fecha_resultado_evaluacion', 'asignacion_jurado.fecha_asignacion_jurado', 'rfu_reto1.rango_inferior_eval_fase as rango_reto1', 'rfu_reto12.rango_inferior_eval_fase as rango_inferior_reto12', 'rfu_reto12.rango_superior_eval_fase as rango_superior_reto12',
		DB::raw("(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN rfu_reto12.notificacion_cambio_registro_fase ELSE rfu_reto1.notificacion_cambio_registro_fase END) as notificacion_cambio_registro_fase"), 'rfu_reto2.notificacion_cambio_registro_fase as notificacion_cambio_registro_fase2', 'rfu_reto2.observaciones_registro_fase_usuario', 'nombre_clase_emprendimiento', 'carta_compormiso_compra.nombre_representante_legal', 'carta_compormiso_compra.apellidos_representante_legal', 'carta_compormiso_compra.identificacion_rep_legal', 'ciudadrepresentante.nombre_ciudad as ciudad_expedicion_epresentante',
		// 'asigjug1_reto2.fecha_evaluacion_jurado as jurado1_reto2_fecha', 'asigjug2_reto2.fecha_evaluacion_jurado as jurado2_reto2_fecha', 'asigjug3_reto2.fecha_evaluacion_jurado as jurado3_reto2_fecha',
		DB::raw("trim(initcap(ciudad.distrito_ciudad)) as departamento_usuario"),
		DB::raw("trim(initcap(ciudad.nombre_ciudad)) as ciudad_usuario"),
		DB::raw("(uev.nombre_usuario || ' ' || COALESCE(puev.primer_apellido_persona, '') || ' ' || COALESCE(puev.segundo_apellido_persona, '')) as nombre_evaluador"),

		DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1913 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as empresa_constituida"),
		DB::raw("(SELECT opencu.texto_opcion_encuesta FROM core.respuesta_encuesta as pgencu JOIN core.opcion_encuesta as opencu ON opencu.codigo_opcion_encuesta = pgencu.codigo_opcion_encuesta WHERE pgencu.codigo_pregunta_encuesta = 1222 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as tipo_documento"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1223 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as numero_documento"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1225 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as telefono_usuario"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1226 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as movil_usuario"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1928 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as direccion_usuario"),
		DB::raw("(SELECT pgencu.texto_respuesta_encuesta FROM core.respuesta_encuesta as pgencu WHERE pgencu.codigo_pregunta_encuesta = 1929 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as codigo_postal_usuario"),
		DB::raw("(SELECT nombre_ciudad FROM core.respuesta_encuesta as pgencu JOIN core.ciudad ON codigo_ciudad = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 1954 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as lugar_expedicion_documento"),
		DB::raw("(SELECT nombre_sector_interes FROM core.respuesta_encuesta as pgencu JOIN core.sector_interes ON codigo_sector_interes = pgencu.texto_respuesta_encuesta::integer WHERE pgencu.codigo_pregunta_encuesta = 1234 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as ciiu"),
		DB::raw("(SELECT nombre_sector_economico FROM core.respuesta_encuesta as pgencu JOIN core.sector_interes ON codigo_sector_interes = pgencu.texto_respuesta_encuesta::integer JOIN core.sector_economico ON sector_interes.codigo_sector_economico = sector_economico.codigo_sector_economico WHERE pgencu.codigo_pregunta_encuesta = 1234 and pgencu.codigo_usuario_encuesta = usuario_encuesta.codigo_usuario_encuesta) as actividad_economica"),
		DB::raw("
			(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN
				(
					SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / 2 ), 2)::text
						FROM (
							SELECT codigo_grupo_item_eval,
							SUM( COALESCE(puntaje_resul_eval_empren, 0) ) AS evaluacion,
							(
								SELECT SUM(puntaje_respuesta_encuesta)
								FROM core.respuesta_encuesta
								INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
								WHERE pregunta_encuesta.codigo_encuesta = 49
								AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
								AND pregunta_encuesta.codigo_pregunta_encuesta in (1245, 1249, 1246, 1247)
								AND respuesta_encuesta.codigo_estado = 8
							) AS scoring

							FROM core.item_evaluacion_emprendimiento
							LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
							LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
		                    LEFT JOIN core.asignacion_jurado ON resultado_evaluacion_emprendimiento.codigo_asignacion_jurado = asignacion_jurado.codigo_asignacion_jurado

							WHERE
							item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND codigo_grupo_item_eval = 1
							AND (asignacion_jurado.codigo_registro_fase_usuario = rfu_reto12.codigo_registro_fase_usuario OR asignacion_jurado.codigo_registro_fase_usuario IS NULL)

							GROUP BY codigo_grupo_item_eval
							ORDER BY codigo_grupo_item_eval
						) as t
					)
				ELSE ''
			END ) as average_differential"
		),
		DB::raw("
			(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN
				(
					SELECT ROUND(SUM( ( t.evaluacion + t.scoring ) / 2 ), 2)::text
						FROM (
							SELECT codigo_grupo_item_eval,
							SUM( COALESCE(puntaje_resul_eval_empren, 0) ) AS evaluacion,
							(
								( SELECT
									SUM((CASE pregunta_encuesta.codigo_pregunta_encuesta
										WHEN 1395
										THEN (
											(CASE WHEN (pregunta_encuesta.codigo_pregunta_encuesta = 1395 and respuesta_encuesta.codigo_opcion_encuesta = 1851)
												THEN ( CASE
													WHEN (
														(SELECT COALESCE(r1260.texto_respuesta_encuesta::double precision, 0)
															FROM core.respuesta_encuesta as r1260
															WHERE r1260.codigo_usuario_encuesta = respuesta_encuesta.codigo_usuario_encuesta
															AND r1260.codigo_pregunta_encuesta = 1260
														) >= 300000
													)
												THEN 7.5 ELSE -7.5 END)
											ELSE 0 END)
										)
										ELSE puntaje_respuesta_encuesta
									END))
								FROM core.respuesta_encuesta
								INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
								WHERE pregunta_encuesta.codigo_encuesta = 49 AND respuesta_encuesta.codigo_estado = 8
								AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
								AND pregunta_encuesta.codigo_pregunta_encuesta IN (1395, 1252, 1253, 1248) )

							) AS scoring

							FROM core.item_evaluacion_emprendimiento
							LEFT JOIN core.evaluacion_item_emprendimiento ON evaluacion_item_emprendimiento.codigo_item_evaluacion = item_evaluacion_emprendimiento.codigo_item_evaluacion
							LEFT JOIN core.resultado_evaluacion_emprendimiento ON resultado_evaluacion_emprendimiento.codigo_resultado_evaluacion = evaluacion_item_emprendimiento.codigo_resultado_evaluacion
		                    LEFT JOIN core.asignacion_jurado ON resultado_evaluacion_emprendimiento.codigo_asignacion_jurado = asignacion_jurado.codigo_asignacion_jurado

							WHERE
							item_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento = 9 AND codigo_grupo_item_eval = 2
							AND (asignacion_jurado.codigo_registro_fase_usuario = rfu_reto12.codigo_registro_fase_usuario OR asignacion_jurado.codigo_registro_fase_usuario IS NULL)

							GROUP BY codigo_grupo_item_eval
							ORDER BY codigo_grupo_item_eval
						) as t
					)
				ELSE ''
			END ) as average_commercial"
		),
		DB::raw("
			(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN
				(SELECT SUM(puntaje_respuesta_encuesta)::text
					FROM core.respuesta_encuesta
					INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
					WHERE pregunta_encuesta.codigo_encuesta = 49 AND respuesta_encuesta.codigo_estado = 8
					AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
					AND pregunta_encuesta.codigo_pregunta_encuesta IN (1254, 1395, 1256) )
				ELSE ''
			END ) as validation_commercial"),
		DB::raw("
			(CASE WHEN rfu_reto12.codigo_registro_fase_usuario IS NOT NULL THEN
				(SELECT SUM(puntaje_respuesta_encuesta)::text
					FROM core.respuesta_encuesta
					INNER JOIN core.pregunta_encuesta ON respuesta_encuesta.codigo_pregunta_encuesta = pregunta_encuesta.codigo_pregunta_encuesta
					WHERE pregunta_encuesta.codigo_encuesta = 49 AND respuesta_encuesta.codigo_estado = 8
					AND respuesta_encuesta.codigo_usuario_encuesta = registro_convocatoria.codigo_usuario_encuesta
					AND pregunta_encuesta.codigo_pregunta_encuesta IN (1250, 1251) )
				ELSE ''
			END ) as average_work_team")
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
		// // Experto financiero
		// $query->leftJoin('core.asignacion_jurado as asigjug1_reto2', function($join) {
		// 	$join->on('rfu_reto2.codigo_registro_fase_usuario', '=', 'asigjug1_reto2.codigo_registro_fase_usuario')
		// 		->where('asigjug1_reto2.codigo_estado', '!=', Estado::getState('removed'))
		// 		->where('asigjug1_reto2.codigo_especialidad', '=', 24);
		// });
		// // Experto negocios
		// $query->leftJoin('core.asignacion_jurado as asigjug2_reto2', function($join) {
		// 	$join->on('rfu_reto2.codigo_registro_fase_usuario', '=', 'asigjug2_reto2.codigo_registro_fase_usuario')
		// 		->where('asigjug2_reto2.codigo_estado', '!=', Estado::getState('removed'))
		// 		->where('asigjug2_reto2.codigo_especialidad', '=', 23);
		// });
		// // Experto sectorial
		// $query->leftJoin('core.asignacion_jurado as asigjug3_reto2', function($join) {
		// 	$join->on('rfu_reto2.codigo_registro_fase_usuario', '=', 'asigjug3_reto2.codigo_registro_fase_usuario')
		// 		->where('asigjug3_reto2.codigo_estado', '!=', Estado::getState('removed'))
		// 		->where('asigjug3_reto2.codigo_especialidad', '=', 22);
		// });

		// Reto 3
		$query->leftJoin('core.registro_fase_usuario as rfu_reto3', function($join){
			$join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'rfu_reto3.codigo_registro_convocatoria')
				->where('rfu_reto3.codigo_fase', '=', 138);
		});
		$query->leftJoin('core.carta_compormiso_compra', 'rfu_reto3.codigo_registro_fase_usuario', '=', 'carta_compormiso_compra.codigo_registro_fase_usuario');
		$query->leftJoin('core.ciudad as ciudadrepresentante', 'carta_compormiso_compra.codigo_ciudad', '=', 'ciudadrepresentante.codigo_ciudad');

		// $query->whereIn('registro_convocatoria.numero_registro_convocatoria', [15, 23, 1695]);
		$query->where('registro_convocatoria.codigo_convocatoria', '=', 113);
		$query->orderBy('fecha_registro_convocatoria','asc');
		$query->orderBy('hora_registro_convocatoria','asc');
		$data = $query->get();

		Excel::create(sprintf('%s_%s_%s', 'reporte_unico', date('Y_m_d'), date('H_m_s')), function($excel) use($data) {
			$excel->sheet('Reporte único', function($sheet)  use($data) {
				// $sheet->mergeCells('A1:AR1');
				// $sheet->appendRow([
				// 	'TRANSVERSAL',
				// 	'RETO 1 - RETO 4',
					// 'RETO 2 - RETO 4',
					// 'RETO 2 - RETO 3 - RETO 4',
					// 'TRANSVERSAL',
					// 'RETO 3 - RETO 4',
					// 'RETO 4'
				// ]);
				// $sheet->cell('A1', function($cell) {
				// 	$cell->setValue('TRANSVERSAL');
				// });
				// $sheet->mergeCells('AS1:AX1');
				// $sheet->appendRow([
					// 'TRANSVERSAL',
					// 'RETO 1 - RETO 4',
					// 'RETO 2 - RETO 4',
					// 'RETO 2 - RETO 3 - RETO 4',
					// 'TRANSVERSAL',
					// 'RETO 3 - RETO 4',
					// 'RETO 4'
				// ]);

				// $sheet->cell('AS1', function($cell) {
				// 	$cell->setValue('RETO 1 - RETO 4');
				// });

				// $sheet->mergeCells('AS1:AX1');
				// $sheet->appendRow([
				// 	'TRANSVERSAL',
				// 	'RETO 1 - RETO 4',
				// 	'RETO 2 - RETO 4',
				// 	'RETO 2 - RETO 3 - RETO 4',
				// 	'TRANSVERSAL',
				// 	'RETO 3 - RETO 4',
				// 	'RETO 4'
				// ]);

				// $sheet->setMergeColumn(array(
				//     'columns' => ['A','B','C','D'],
				//     'rows' => [
				//         array(2,3),
				//         array(5,11),
				//     ]
				// ));

				// Headers
				$sheet->appendRow([
					'Código Secuencial',
					'Fecha de Postulación/Registro',
					'Tienes empresa legalmente constituida (SI/NO)',
					'Tipo de Postulación (Persona Natural / Persona Jurídica) Proyecto-Empresa',
					'Nombre proyecto/Empresa',
					'Género',
					'Nombres',
					'Primer Apellido',
					'Segundo Apellido',
					'Tipo de Documento',
					'No. Identificación',
					'Lugar de Expedición',
					'Número de Teléfono',
					'Número de Celular',
					'Correo Electrónico',
					'Ciudad de Residencia',
					'Departamento',
					'Dirección de Correspondencia',
					'Código Postal',
					'Género',
					'Nombres Completos',
					'Apellidos Completos',
					'Tipo de Documento',
					'No. Identificación',
					'Lugar de Expedición',
					'Número de Teléfono',
					'Número de Celular',
					'Correo Electrónico',
					'Ciudad de Residencia',
					'Departamento',
					'Dirección de Domicilio',
					'Nombres',
					'Primer Apellido',
					'Segundo Apellido',
					'Número de Teléfono',
					'Número Celular',
					'Correo Electrónico',
					'Dirección de Correspondencia',
					'Codigo Postal',
					'NIT',
					'Razón Social',
					'CIIU',
					'Actividad Económica',
					'Sector Económico o Industria',
					// RETO 1 - RETO 4
					'Rango Evaluacion Reto 1',
					'Puntaje Inicial Reto 1',
					'Puntaje Criterio 1 Reto 1',
					'Puntaje Criterio 2 Reto 1',
					'Puntaje Criterio 3 Reto 1',
					'Puntaje Criterio 4 Reto 1',
					'Total Puntaje Final Reto 1',
					'Rango Inferior Reto 1.2',
					'Rango Superior Reto 1.2',
					'Sector Económico o Industria Ajustado por Evaluador',
					'Observaciones Evaluación Reto 1',
					'Nombre del Evaluador Reto 1.2',
					'Fecha de asignación de la postulación al evaluador',
					'Fecha Evaluación Reto 1.2',
					'Fecha de Notificación',
					'Fecha y hora de emisión del reporte',
					// RETO 2 - RETO 4
					'Experto 1. Inversionista',
					'Fecha del Conversatorio Experto 1',
					'Experto 2. Desarrollo de Negocios',
					'Fecha del Conversatorio Experto 2',
					'Experto 3. Experto Sectorial',
					'Fecha del Conversatorio Experto 3',
					'Puntaje Criterio 1 Reto 2',
					'Puntaje Criterio 2 Reto 2',
					'Puntaje Criterio 3 Reto 2',
					'Puntaje Criterio 4 Reto 2',
					'Puntaje Final Reto 2',
					'Recomendaciones / Comentarios de Líder Reto 2 a Reto 4',
					'Fecha Notificación Reto 2',
					'Número de Notificación',
					'Recomendación 1',
					'Recomendación 2',
					'Recomendación 3',
					'Recomendación 4',
					'Recomendación 5',
					'Recomendación 6',
					'Valor de la Llave en Números',
					'Valor de la Llave en Letras',
					'Categoría de Servicio  1',
					'Categoría de Servicio  2',
					'Categoría de Servicio  3',
					'Estado del Empresario',
					// RETO 3 - RETO 4
					'Certificado de Existencia y Representación Legal (CERL)',
					'Régistro Único Tributario (RUT)',
					'Cédula de Representante Legal',
					'Certificación de Aportes de Seguridad Social',
					'Fecha Consulta Centinela',
					'Resultados Centinela',
					'Fecha de Aceptación Carta de Compromiso',
					'Fecha de Aprobación iNNpulsa',
					'Nombre del Proveedor',
					'Nombre del Servicio',
					'Duración Inicial del Servicio',
					'Duración Final del Servicio',
					'Valor Final del Servcio',
					'Aporte Unidad',
					'Aporte Empresario',
					'Entregables definidos',
					'Categoría de Servicio',
					'Fecha de Aceptación condiciones del acuerdo Asesor',
					'Fecha de Aceptación condiciones del acuerdo Empresario',
					'Fecha de Aceptación condiciones del acuerdo iNNpulsa',
					'Estado entregables enviados por el Asesor',
					'Certificado de Existencia y Represenetación Legal (CERL)',
					'Régistro Único Tributario (RUT)',
					'Cédula de Representante Legal',
					'Certificación de Aportes de Seguridad Social',
					'Certificación Bancaria',
					'Fecha Consulta Centinela',
					'Resultados Centinela',
					'Calificación Empresario a Asesor',
					'Calificación Asesor a Empresario',
					'Recomendaciones / Comentarios de Proveedor Servicios a Reto 4',
					'Fecha Radicación Factura',
					'Número de Factura o Cuenta de cobro',
					'Fecha de Aprobación factura',
					'Valor final pagado',
					'Recomendaciones / Comentarios de Líder Reto 3 a Reto 4',
					// RETO 4
					'¿Cómo genera ingresos tu empresa o negocio?',
					'Describe tu producto (bien o servicio) innovador',
					'¿Qué problema o necesidad del mercado resuelve tu producto (bien o servicio) innovador?',
					'¿Cómo resuelve ese problema tu producto (bien o servicio) innovador? ¿Qué es lo innovador de tu producto (bien o servicio) ¿qué tiene de diferente con respecto a otros productos que resuelven el mismo problema o necesidad)?',
					'¿Cuál es el perfil de tu cliente?',
					'¿Cuál es el tamaño de mercado al que puede llegar tu producto (bien o servicio)? ¿Cuántos clientes, cuánto dinero, eso representa qué porcentaje del total?',
					'¿La empresa tiene intenciones de expandirse a otros mercados fuera de su mercado actual ? Describe.',
					'¿Qué haces mejor que tu competencia? ¿Qué distingue a tu empresa frente a la competencia? ¿Quiénes son tus competidores?',
					'¿Cuáles son los principales retos que tu empresa enfrentará en los próximos 5 años? ¿Cómo te estás preparando?',
					'Indica las ventas registradas de tu empresa o negocio en pesos colombianos del año en curso',
					'Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador) en pesos colombianos del año en curso',
					'Indica las ventas específicas de TU PRODUCTO (bien o servicio innovador)  en pesos colombianos en el año 2015'
				]);
				foreach ($data as $value) {
					$sheet->appendRow([
						$value->numero_registro_convocatoria,
						$value->fecha_registro_convocatoria,
						$value->empresa_constituida,
						$value->nombre_clase_emprendimiento,
						$value->nombre_proyecto,
						isset(Usuario::$gender[$value->genero_persona]) ? Usuario::$gender[$value->genero_persona]: '',
						$value->nombre_usuario,
						$value->primer_apellido_persona,
						$value->segundo_apellido_persona,
						$value->tipo_documento,
						$value->numero_documento,
						$value->lugar_expedicion_documento,
						$value->telefono_usuario,
						$value->movil_usuario,
						$value->correo_electronico,
						$value->ciudad_usuario,
						$value->departamento_usuario,
						$value->direccion_usuario,
						$value->codigo_postal_usuario,
						// TRANSVERSAL
						'',
						$value->nombre_representante_legal,
						$value->apellidos_representante_legal,
						'',
						$value->identificacion_rep_legal,
						$value->ciudad_expedicion_epresentante,
						'',
						'',
						'',
						'',
						'',
						'',
						$value->nombre_usuario,
						$value->primer_apellido_persona,
						$value->segundo_apellido_persona,
						$value->telefono_usuario,
						$value->movil_usuario,
						$value->correo_electronico,
						$value->direccion_usuario,
						$value->codigo_postal_usuario,
						$value->identificacion_usuario,
						$value->nombre_proyecto,
						$value->ciiu,
						$value->actividad_economica,
						$value->nombre_categoria_proyecto,
						// RETO 1 - RETO 4
						$value->rango_reto1,
						$value->puntaje_total_encuesta,
						$value->average_differential,
						$value->average_commercial,
						$value->validation_commercial,
						$value->average_work_team,
						$value->puntaje_total_eval_emprendi,
						$value->rango_inferior_reto12,
						$value->rango_superior_reto12,
						$value->nombre_categoria_proyecto_evaluador,
						$value->comentario_resultado_evaluacion,
						$value->nombre_evaluador,
						$value->fecha_asignacion_jurado,
						$value->fecha_resultado_evaluacion,
						$value->notificacion_cambio_registro_fase,
						date('Y-m-d H:h:s'),
						// RETO 2 - RETO 4
						'',
						$value->jurado1_reto2_fecha,
						'',
						$value->jurado2_reto2_fecha,
						'',
						$value->jurado3_reto2_fecha,
						'',
						'',
						'',
						'',
						'',
						$value->observaciones_registro_fase_usuario,
						$value->notificacion_cambio_registro_fase2,
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						// RETO 2 - RETO 3 - RETO 4
						(!empty($value->llaves_de_acceso) && $value->llaves_de_acceso > 0) ? $value->llaves_de_acceso : '',
						(!empty($value->llaves_de_acceso) && $value->llaves_de_acceso > 0) ? NumeroALetras::convertir($value->llaves_de_acceso) : '',
						'',
						'',
						'',
						'',
						// RETO 3 - RETO 4
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						// RETO 4
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						'',
						''
					]);
				}
			});
		})->export('xls');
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
