@extends('reports.layout', ['title' => $title])
@section('content')
{{--*/ $data_admin_management = Custom\Innpulsa::getResultScoreAdminManagement($answers); /*--}}
{{--*/ $data_human_management = Custom\Innpulsa::getResultScoreHumanManagement($answers); /*--}}
{{--*/ $data_financial_management = Custom\Innpulsa::getResultScoreFinancialManagement($answers); /*--}}
{{--*/ $data_commercial_management = Custom\Innpulsa::getResultScoreCommercialManagement($answers); /*--}}
{{--*/ $data_production_management = Custom\Innpulsa::getResultScoreProductionManagement($answers); /*--}}
{{--*/ $data_radar_chart =[
	$data_admin_management->title => $data_admin_management->score,
	$data_human_management->title => $data_human_management->score,
	$data_financial_management->title => $data_financial_management->score,
	$data_commercial_management->title => $data_commercial_management->score,
	$data_production_management->title => $data_production_management->score
]; /*--}}

{{--*/ $disminucion_cartera2014 = Custom\Innpulsa::getCashFlow($answers)->disminucion_cartera2014; /*--}}
{{--*/ $disminucion_cartera2015 = Custom\Innpulsa::getCashFlow($answers)->disminucion_cartera2015; /*--}}

{{--*/ $disminucion_inventarios2014 = Custom\Innpulsa::getCashFlow($answers)->disminucion_inventarios2014; /*--}}
{{--*/ $disminucion_inventarios2015 = Custom\Innpulsa::getCashFlow($answers)->disminucion_inventarios2015; /*--}}

{{--*/ $disminucion_otros_activos_corrientes2014 = Custom\Innpulsa::getCashFlow($answers)->disminucion_otros_activos_corrientes2014; /*--}}
{{--*/ $disminucion_otros_activos_corrientes2015 = Custom\Innpulsa::getCashFlow($answers)->disminucion_otros_activos_corrientes2015; /*--}}

{{--*/ $disminucion_proveedores2014 = Custom\Innpulsa::getCashFlow($answers)->disminucion_proveedores2014; /*--}}
{{--*/ $disminucion_proveedores2015 = Custom\Innpulsa::getCashFlow($answers)->disminucion_proveedores2015; /*--}}

{{--*/ $disminucion_otros_pasivos_corrientes2014 = Custom\Innpulsa::getCashFlow($answers)->disminucion_otros_pasivos_corrientes2014; /*--}}
{{--*/ $disminucion_otros_pasivos_corrientes2015 = Custom\Innpulsa::getCashFlow($answers)->disminucion_otros_pasivos_corrientes2015; /*--}}

{{--*/ $inversion_capital_trabajo2014 = Custom\Innpulsa::getCashFlow($answers)->inversion_capital_trabajo2014; /*--}}
{{--*/ $inversion_capital_trabajo2015 = Custom\Innpulsa::getCashFlow($answers)->inversion_capital_trabajo2015; /*--}}

{{--*/ $impuestos2014 = Custom\Innpulsa::getCashFlow($answers)->impuestos2014; /*--}}
{{--*/ $impuestos2015 = Custom\Innpulsa::getCashFlow($answers)->impuestos2015; /*--}}

{{--*/ $efectivo_neto_operacional2014 = Custom\Innpulsa::getCashFlow($answers)->efectivo_neto_operacional2014; /*--}}
{{--*/ $efectivo_neto_operacional2015 = Custom\Innpulsa::getCashFlow($answers)->efectivo_neto_operacional2015; /*--}}

{{--*/ $ventas_activos_fijos_2014 = Custom\Innpulsa::getCashFlow($answers)->ventas_activos_fijos_2014; /*--}}
{{--*/ $ventas_activos_fijos_2015 = Custom\Innpulsa::getCashFlow($answers)->ventas_activos_fijos_2015; /*--}}

{{--*/ $disminuciones_inversiones_permanentes2014 = Custom\Innpulsa::getCashFlow($answers)->disminuciones_inversiones_permanentes2014; /*--}}
{{--*/ $disminuciones_inversiones_permanentes2015 = Custom\Innpulsa::getCashFlow($answers)->disminuciones_inversiones_permanentes2015; /*--}}

{{--*/ $disminuciones_activos_diferidos2014 = Custom\Innpulsa::getCashFlow($answers)->disminuciones_activos_diferidos2014; /*--}}
{{--*/ $disminuciones_activos_diferidos2015 = Custom\Innpulsa::getCashFlow($answers)->disminuciones_activos_diferidos2015; /*--}}

{{--*/ $efectivo_neto_actividdes_inversion2014 = Custom\Innpulsa::getCashFlow($answers)->efectivo_neto_actividdes_inversion2014; /*--}}
{{--*/ $efectivo_neto_actividdes_inversion2015 = Custom\Innpulsa::getCashFlow($answers)->efectivo_neto_actividdes_inversion2015; /*--}}

{{--*/ $flujo_caja_libre2014 = Custom\Innpulsa::getCashFlow($answers)->flujo_caja_libre2014; /*--}}
{{--*/ $flujo_caja_libre2015 = Custom\Innpulsa::getCashFlow($answers)->flujo_caja_libre2015; /*--}}
{{--*/ $gastos_financieros2014 = Custom\Innpulsa::getCashFlow($answers)->gastos_financieros2014; /*--}}
{{--*/ $gastos_financieros2015 = Custom\Innpulsa::getCashFlow($answers)->gastos_financieros2015; /*--}}
{{--*/ $amortizacion_bancos_bonos_cp2014 = Custom\Innpulsa::getCashFlow($answers)->amortizacion_bancos_bonos_cp2014; /*--}}
{{--*/ $amortizacion_bancos_bonos_cp2015 = Custom\Innpulsa::getCashFlow($answers)->amortizacion_bancos_bonos_cp2015; /*--}}
{{--*/ $amortizacion_bancos_bonos_lp2014 = Custom\Innpulsa::getCashFlow($answers)->amortizacion_bancos_bonos_lp2014; /*--}}
{{--*/ $amortizacion_bancos_bonos_lp2015 = Custom\Innpulsa::getCashFlow($answers)->amortizacion_bancos_bonos_lp2015; /*--}}
{{--*/ $efectivo_neto_actividades_financiacion2014 = Custom\Innpulsa::getCashFlow($answers)->efectivo_neto_actividades_financiacion2014; /*--}}
{{--*/ $efectivo_neto_actividades_financiacion2015 = Custom\Innpulsa::getCashFlow($answers)->efectivo_neto_actividades_financiacion2015; /*--}}
{{--*/ $flujo_caja_libre_despues_financiacion2014 = Custom\Innpulsa::getCashFlow($answers)->flujo_caja_libre_despues_financiacion2014; /*--}}
{{--*/ $flujo_caja_libre_despues_financiacion2015 = Custom\Innpulsa::getCashFlow($answers)->flujo_caja_libre_despues_financiacion2015; /*--}}

	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Información del empresario/emprendedor</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th width="20%">Emprendedor</th>
				<td width="30%">{{ $user->user_name }}</td>
				<th width="30%">Número de identificación</th>
				<td width="20%">{{ $answers->where('question_id', 1223)->first()->answer }}</td>
			</tr>
			<tr>
				<th width="20%">Género</th>
				<td width="30%">{{ App\Models\Seguridad\Usuario::$gender[$user->genero_persona] }}</td>
				<th width="30%">Fecha de nacimiento</th>
				<td width="20%">{{ $user->fecha_nacimiento_usuario }}</td>
			</tr>
			<tr>
				<th width="20%">Correo electrónico</th>
				<td width="30%">{{ $user->correo_electronico }}</td>
				<th width="30%">Ciudad</th>
				<td width="20%">{{ $user->nombre_ciudad }}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Información de la empresa</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th width="35%">Emprendimiento</th>
				<td width="15%">{{ $user->entity_name }}</th>
				<th width="35%">NIT</td>
				<td width="15%">{{ $answers->where('question_id', 1230)->first()->answer }}</td>
			</tr>
			<tr>
				<th width="35%">Sector</th>
				<td width="15%">{{ App\Models\core\SectorInteres::getSectorByActivity($answers->where('question_id', 1234)->first()->answer)->nombre_sector_economico }}</td>
				<th width="35%">Empleados contratados por nómina</th>
				<td width="15%">{{ $answers->where('question_id', 1244)->first()->answer }}</td>
			</tr>
			<tr>
				<th width="35%">Ventas del año en curso</th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1236)->first()->answer,2,'.',',') }}</td>
				<th width="35%">Ventas al exterior en USD del año en curso</th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1240)->first()->answer) }}</td>
			</tr>
			<tr>
				<th width="35%">Ventas en el año 2015 (COP)</th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1237)->first()->answer,2,'.',',') }}</td>
				<th width="35%">Ventas al exterior en USD en el año 2015</th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1241)->first()->answer) }}</td>
			</tr>
			<tr>
				<th width="35%">Ventas en el año 2014 (COP)</th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1238)->first()->answer,2,'.',',') }}</td>
				<th width="35%">Ventas al exterior en USD en el año 2014 </th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1242)->first()->answer) }}</td>
			</tr>
			<tr>
				<th width="35%">Ventas en el año 2013 (COP)</th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1239)->first()->answer,2,'.',',') }}</td>
				<th width="35%">Ventas al exterior en USD en el año 2013 </th>
				<td width="15%" class="currency">{{ number_format($answers->where('question_id', 1243)->first()->answer) }}</td>
			</tr>
			<tr>
				<th>Describe en una frase a qué se dedica tu empresa</th>
				<td colspan="3">{{ $answers->where('question_id', 1235)->first()->answer }}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Información del nuevo producto (bien o servicio) o modelo de negocio</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th colspan="2">Describe en una frase el producto (bien o servicio) o modelo de negocio innovador</th>
				<td colspan="2">{{ $answers->where('question_id', 1255)->first()->answer }}</td>
			</tr>
			<tr>
				<th width="50%" colspan="2">Ventas totales del año en curso</th>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1260)->first()->answer,2,'.',',') }}</td>
			</tr>
			<tr>
				<th width="50%" colspan="2">Ventas totales en el año 2015 (COP)</th>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1259)->first()->answer,2,'.',',') }}</td>
			</tr>
			<tr>
				<th width="50%" colspan="2">Ventas totales en el año 2014 (COP)</th>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1258)->first()->answer,2,'.',',') }}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión administrativa</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="4">{!! $data_admin_management->texto_respuesta !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión humana y cultura de la innovación</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="4">{!! $data_human_management->texto_respuesta !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión financiera</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="4">{!! $data_financial_management->texto_respuesta !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión comercial</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="4" >{!! $data_commercial_management->texto_respuesta !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión de la producción</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="4">{!! $data_production_management->texto_respuesta !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Resultado por área de la empresa</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td class="center"><img src="https://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/institutions/innpulsa/radar_chart.png"></td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="1" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Flujo de caja</th>
			</tr>
			<tr>
				<th colspan="4">
					<h5>¿Qué es el flujo de caja? Son los flujos de entrada y de salida de efectivo en un periodo dado. En un indicador muy importante en la determinación de la liquidez de la empresa. Los flujos de caja sirven para determinar problemas de liquidez e la empresa y viabilidad de proyectos de inversión.</h5>
				</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="2"></td>
				<td>Diciembre 2014</td>
				<td>Diciembre 2015</td>
			</tr>
			<tr>
				<td colspan="4">FLUJO DE EFECTIVO GENERADO POR LA OPERACIÓN</td>				
			</tr>
			<tr>
				<td colspan="2">EBITDA</td>
				<td>{{ $answers->where('question_id', 1393)->where('option_code_x', 1857)->where('option_code_y', 1934)->first()->answer }}</td>
				<td>{{ $answers->where('question_id', 1393)->where('option_code_x', 1858)->where('option_code_y', 1934)->first()->answer }}</td>
			</tr>
			<tr>
				<td colspan="2">(Aumento) / Disminución Cartera</td>				
				<td>{{ $disminucion_cartera2014 }}</td>				
				<td>{{ $disminucion_cartera2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">(Aumento)/ Disminución Inventarios</td>
				<td>{{ $disminucion_inventarios2014 }}</td>
				<td>{{ $disminucion_inventarios2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">(Aumento)/ Disminución Otros Activos Corrientes</td>				
				<td>{{$disminucion_otros_activos_corrientes2014}}</td>
				<td>{{$disminucion_otros_activos_corrientes2015}}</td>
			</tr>
			<tr>
				<td colspan="2">Aumento / (Disminución) Proveedores </td>				
				<td>{{$disminucion_proveedores2014}}</td>
				<td>{{$disminucion_proveedores2015}}</td>
			</tr>
			<tr>
				<td colspan="2">Aumento / (Disminución) Otros Pasivos Corrientes</td>				
				<td>{{$disminucion_otros_pasivos_corrientes2014}}</td>
				<td>{{$disminucion_otros_pasivos_corrientes2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= INVERSION EN CAPITAL DE TRABAJO</td>
				<td>{{$inversion_capital_trabajo2014}}</td>
				<td>{{$inversion_capital_trabajo2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(-) Impuestos</td>				
				<td>{{$impuestos2014}}</td>
				<td>{{$impuestos2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= EFECTIVO NETO OPERACIONAL (1)</td>
				<td>{{$efectivo_neto_operacional2014}}</td>
				<td>{{$efectivo_neto_operacional2015}}</td>
			</tr>
			<tr>
				<td colspan="4">FLUJO DE EFECTIVO EN ACTIVIDADES DE INVERSION</td>
			</tr>
			<tr>
				<td colspan="2">(Mantenimiento y Expansión) / Venta de Activos Fijos</td>
				<td>{{$ventas_activos_fijos_2014}}</td>
				<td>{{$ventas_activos_fijos_2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(Aumento) / Disminución en Inversiones Permanentes</td>
				<td>{{$disminuciones_inversiones_permanentes2014}}</td>
				<td>{{$disminuciones_inversiones_permanentes2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(Aumento) / Disminución en Activos Diferidos e Intangibles</td>
				<td>{{$disminuciones_activos_diferidos2014}}</td>
				<td>{{$disminuciones_activos_diferidos2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= EFECTIVO NETO EN ACTIVIDADES DE INVERSION (2)</td>
				<td>{{$efectivo_neto_actividdes_inversion2014}}</td>
				<td>{{$efectivo_neto_actividdes_inversion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= FLUJO DE CAJA LIBRE (1)+(2)=(3)</td>
				<td>{{$flujo_caja_libre2014}}</td>
				<td>{{$flujo_caja_libre2015}}</td>
			</tr>
			<tr>
				<td colspan="4">FLUJO DE EFECTIVO EN ACTIVIDADES DE FINANCIACION</td>
			</tr>
			<tr>
				<td colspan="2">(-/+) Gastos Financieros</td>
				<td>{{$gastos_financieros2014}}</td>
				<td>{{$gastos_financieros2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(+/-) Amortizacion Bancos y Bonos CP</td>
				<td>{{$amortizacion_bancos_bonos_cp2014}}</td>
				<td>{{$amortizacion_bancos_bonos_cp2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(+/-) Amortizacion Bancos y Bonos LP</td>
				<td>{{$amortizacion_bancos_bonos_lp2014}}</td>
				<td>{{$amortizacion_bancos_bonos_lp2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= EFECTIVO NETO EN ACTIVIDADES DE FINANCIACION (4)</td>
				<td>{{$efectivo_neto_actividades_financiacion2014}}</td>
				<td>{{$efectivo_neto_actividades_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= FLUJO DE CAJA LIBRE DESPUES DE FINANCIACION (3)+(4)=(5)</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="4">OTROS FLUJOS DE EFECTIVO</td>
			</tr>
			<tr>
				<td colspan="2">Ingresos Financieros</td>
				<td>{{$gastos_financieros2014}}</td>
				<td>{{$gastos_financieros2015}}</td>
			</tr>
			<tr>
				<td colspan="2">Otros (Neto no Operacional)</td>
				<td>{{$amortizacion_bancos_bonos_cp2014}}</td>
				<td>{{$amortizacion_bancos_bonos_cp2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(Aumento)/ Disminución Otros Activos</td>
				<td>{{$amortizacion_bancos_bonos_lp2014}}</td>
				<td>{{$amortizacion_bancos_bonos_lp2015}}</td>
			</tr>
			<tr>
				<td colspan="2">Aumento / (Disminución) Otros Pasivos</td>
				<td>{{$efectivo_neto_actividades_financiacion2014}}</td>
				<td>{{$efectivo_neto_actividades_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">Capital Social</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">Aumento / (Disminución) Patrimonio de los Accionistas</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= EFECTIVO NETO EN OTROS (6)</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">= FLUJO DE CAJA NETO (5)+(6)=(7)</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">SALDO INICIAL DISPONIBLE E INVERSIONES TEMPORALES</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">SALDO FINAL DISPONIBLE E INVERSIONES TEMPORALES</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
			<tr>
				<td colspan="2">(AUMENTO) / DISMINUCION EN DISPONIBLE (8)</td>
				<td>{{$flujo_caja_libre_despues_financiacion2014}}</td>
				<td>{{$flujo_caja_libre_despues_financiacion2015}}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="1" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">RAZONES FINANCIERAS</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td colspan="2"></td>
				<td>Diciembre 2014</td>
				<td>Diciembre 2015</td>
			</tr>
			<tr>
				<td colspan="4">EVOLUCIÓN OPERACIONAL Y RENTABILIDAD</td>
			</tr>
			<tr>
				<td colspan="2">Evolución de Ventas</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->evolucion_ventas2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->evolucion_ventas2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Evolución EBITDA</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->evolucion_ebitda2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->evolucion_ebitda2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">CAPEX / Ventas</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->capex_ventas2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->capex_ventas2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">ROA</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->roa2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->roa2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">ROE</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->roe2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->roe2015 }}</td>
			</tr>
			<tr>
				<td colspan="4">ENDEUDAMIENTO</td>
			</tr>
			<tr>
				<td colspan="2">Grado de Endeudamiento (Total Pasivo / Total Activo)</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->grado_endeudamiento2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->grado_endeudamiento2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Obligaciones Financieras / Ventas</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->obligaciones_financieras_ventas2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->obligaciones_financieras_ventas2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Obligaciones Financieras / EBITDA</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->obligaciones_financieras_ebitda2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->obligaciones_financieras_ebitda2015 }}</td>
			</tr>
			<tr>
				<td colspan="4">Cobertura Deuda</td>
			</tr>
			<tr>
				<td colspan="2">Ebitda / Gastos Financieros</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->ebitda_gastos_financieros2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->ebitda_gastos_financieros2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Ebitda / (Total Deuda CP + Gastos Financieros)</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->ebitda_gastos_tdcp_gf2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->ebitda_gastos_tdcp_gf2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Flujo Caja Libre / Gastos Financieros</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->flujo_caja_libre2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->flujo_caja_libre2015 }}</td>
			</tr>
			<tr>
				<td colspan="4">ACTIVIDAD</td>
			</tr>
			<tr>
				<td colspan="2">Días Plazo Cobro (Cartera)</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->dias_plazo_cobro2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->dias_plazo_cobro2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Días de Inventarios</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->dias_inventario2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->dias_inventario2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Días Plazo Pago (Proveedores)</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->dias_plazo_pago2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->dias_plazo_pago2015 }}</td>
			</tr>
			<tr>
				<td colspan="2">Ciclo Operacional</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->ciclo_operacional2014 }}</td>
				<td>{{ Custom\Innpulsa::getFinancialReasons($answers)->ciclo_operacional2015 }}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<table> 		
 	@foreach($answers as $response)
 	{{--*/	$question_id = $response->question_id; /*--}}
 	{{--*/	$question_type = $response->question_type; /*--}}
 	{{--*/	$question_class = $response->question_class; /*--}}
 	{{--*/	$field_type = $response->field_type; /*--}}	
 	{{--*/	$option_code_x = $response->option_code_x; /*--}} 	
 	{{--*/	$text_option_x = $response->text_option_x; /*--}}
 	{{--*/	$option_code_y = $response->option_code_y; /*--}}	
 	{{--*/	$text_option_y = $response->text_option_y; /*--}}
 	{{--*/	$question = $response->question; /*--}}
 	{{--*/	$answer = $response->answer; /*--}}
 	
 	@if(is_numeric($answer))
 		{{--*/	$answer = number_format($answer); /*--}}	
 	@endif
 
 	@if($question_type == App\Models\Core\PreguntaEncuesta::getTypeQuestion('matrix'))<!-- Matriz -->
 		{{--*/	$question = $question.": ".$text_option_y." / ".$text_option_x; /*--}}
 		{{--*/	$question_id = $question_id.", ".$option_code_x.", ".$option_code_y; /*--}}
 	@elseif($question_type == App\Models\Core\PreguntaEncuesta::getTypeQuestion('simple_closed'))<!-- Seleccion siempre -->
 		{{--*/	$answer = $text_option_y; /*--}}
 	@endif
 		<tr>
 			<td colspan="2">{{$question_id}} {{$question}}</td>
 			<td colspan="2">{{$answer}}</td>
 		</tr>
 	@endforeach
 	</table>
@stop