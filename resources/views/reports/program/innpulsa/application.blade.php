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
@stop