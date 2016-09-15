@extends('reports.layout', ['title' => $title])

@section('content')
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Información del Empresario/Emprendedor</th>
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
				<th width="20%">Genero</th>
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
				<th colspan="4" class="subtitle">Información de la Empresa</th>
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
				<td width="15%">{{ $answers->where('question_id', 1234)->first()->answer }}</td>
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
				<th>Describa en una frase a qué se dedica su empresa</th>
				<td colspan="3">{{ $answers->where('question_id', 1235)->first()->answer }}</td>
			</tr>
		</tbody>
	</table>
	<br>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Información del Nuevo Producto (Bien o Servicio) o Modelo de negocio</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th colspan="2">Describa en una frase el producto (Bien o Servicio) o Modelo de negocio innovador</th>
				<td colspan="2">{{ $answers->where('question_id', 1255)->first()->answer }}</td>
			</tr>
			<tr>
				<th width="50%" colspan="2">Ventas totales del año en curso</th>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1260)->first()->answer) }}</td>
			</tr>
			<tr>
				<th width="50%" colspan="2">Ventas totales en el año 2015 (COP)</th>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1259)->first()->answer) }}</td>
			</tr>
			<tr>
				<th width="50%" colspan="2">Ventas totales en el año 2014 (COP)</th>
				<td width="50%" colspan="2">{{ number_format($answers->where('question_id', 1258)->first()->answer) }}</td>
			</tr>
		</tbody>
	</table>	
	<br>	
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión Administrativa</th>
			</tr>
		</thead>
		<tbody>		
			<tr>
				<td colspan="4">{!! Custom\Innpulsa::getResultScoreAdminManagement($answers) !!}<td>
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
				<td colspan="4">{!! Custom\Innpulsa::getResultScoreHumanManagement($answers) !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión Financiera</th>
			</tr>
		</thead>
		<tbody>		
			<tr>
				<td colspan="4">{!! Custom\Innpulsa::getResultScoreFinancialManagement($answers) !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión Comercial</th>
			</tr>
		</thead>
		<tbody>		
			<tr>
				<td colspan="4" >{!! Custom\Innpulsa::getResultScoreCommercialManagement($answers) !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Gestión de la producción </th>
			</tr>
		</thead>
		<tbody>		
			<tr>
				<td colspan="4">{!! Custom\Innpulsa::getResultScoreProductionManagement($answers) !!}<td>
			</tr>
		</tbody>
	</table>
	<br>
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<th colspan="4" class="subtitle">Resultado por Área de la Empresa</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td class="center"><img src="http://www.kalsec.com/files/misc/Med%20Sell%20Sheet%20Spider%20chart.jpg"></td>				
			</tr>
		</tbody>
	</table>
@stop