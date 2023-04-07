<html>
	<head>
		<style>
			/** Define the margins of your page **/
			@page {
				margin: 100px 50px 100px 50px;
			}
			header {
				position: fixed;
				top: -60px;
				left: 0px;
				right: 0px;
				height: 50px;

				/** Extra personal styles **/
				background-color: #ffffff;
				color: white;
				text-align: center;
				line-height: 35px;
			}
			footer {
				position: fixed;
				bottom: -60px;
				left: 0px;
				right: 0px;
				height: 50px;

				/** Extra personal styles **/
				font-family: Arial, Helvetica, sans-serif;
				font-size: 9px;
				background-color: #ffffff;
				color: black;
				text-align: right;
				line-height: 35px;
			}
			table, th, td {
				border: 1px solid rgb(184, 178, 178);
				border-collapse: collapse;
				font-family: Arial, Helvetica, sans-serif;
				font-size: 12px;
				width: 100%;
			}
			th {
				text-align: left;
				padding: 2.5px;
			}
			td {
				background-color: #d9d9d9;
				color: black;
				padding: 2.5px;
				font-size: 10px;
			}
			h5 {
				font-family: Arial, Helvetica, sans-serif;
				font-size: 12px;
			}
			h5 .title {
				margin-top: 25px;
				text-align: center;
			}
			h6 {
				font-family: Arial, Helvetica, sans-serif;
				font-size: 12px;
				margin: 10px 0 0 0;
			}
			.padding h6 {
				padding: 3px;
			}
			ul {
				list-style: none;
				padding: 0;
				margin: 0;
			}
			li {
				padding-left: 16px;
				color: black;
				font-family: Arial, Helvetica, sans-serif;
				font-size: 11px;
			}
			li::before {
				content: "•";
				padding-right: 8px;
				color: black;
			}
			li .justify{
				text-align: justify;
			}
			.content-info {
				padding: 0 5px 0 27px;
				position: relative;
			}
			.bg-blue {
				background: rgb(39, 167, 221);
				color: white;
			}
			.sub-title {
				text-align: center;
				/*border: 1px solid rgb(184, 178, 178);*/
			}
			.scoring-1 {
				margin: 0;
				padding: 0;
				height: 230px;
				width: 320px;
				box-sizing: border-box;
				text-align: center;
			}
			.id-table {
				background: white;
				text-align: center;
			}
			.description-table {
				background: white;
			}
			.scoring-table {
				text-align: center;
			}
			.container {
				display: flex;
				justify-content: center;
				margin-top: 100px;
				border: 1px solid rgb(184, 178, 178);
			}
			.item {
				margin: 0;
				padding: 0;
				text-align: center;
				/*align-self: center;*/
				box-sizing: border-box;
			}
			.average-sc-1 {
				background: white;
				text-align: center;
			}
		</style>
	</head>

	<body>
		<header>
			<img src="https://lh6.googleusercontent.com/-sS39Uwo7dkk7ZquDKH_GMnwhEWVu1BFj9cN435oPTMAJr4j72SlvkznNr2k61FMe2fLJtPrL5nhkwwZDbKA-KUvaUSMWXuwP3cWNHNYEgXK2EDnnplR58kgIbZLl7X9FrnEQDmhZuw1XUsYD-KcX3c"
				alt="Encabezado"  width="600px" height="50px">
		</header>
		<footer>
			Copyright © @php echo date("Y") @endphp
		</footer>
		<main>
			<h5 class="title">
				DIAGNÓSTICO DE INNOVACIÓN PROYECTO - “FORTALECIMIENTO DEL SISTEMA REGIONAL DE
				CIENCIA, TECNOLOGÍA E INNOVACIÓN MEDIANTE EL FOMENTO A LA INNOVACIÓN Y EL DESARROLLO
				TECNOLÓGICO DE LAS MIPYME DEL DEPARTAMENTO DE BOLÍVAR.
			</h5>
			<br>
			<table>
				<tr>
					<th>Nombre del encuestador</th>
					<td>Luz Angélica Saumeth</td>
				</tr>
				<tr>
					<th>Fecha de diligenciamiento de la encuesta</th>
					<td> @php echo (date("d-m-Y")) @endphp </td>
				</tr>
			</table>

			<div>
				@include('emails.diagnosis.siinovapdf.datosbasicos')
			</div>
			<div>
				@include('emails.diagnosis.siinovapdf.componenteproductivo')
			</div>
			<div class="container">
				@include('emails.diagnosis.siinovapdf.scoring-1', ['answers_eval' => $_answers_eval])
			</div>
			<br>
			<br>
			<div>
				@php $i = 1 @endphp
				<table>
					<thead>
						<tr class="bg-blue">
							<th>Sigla</th>
							<th>Criterios</th>
							<th>Puntaje Obtenido</th>
						</tr>
					</thead>
					<tbody>
						@php
							$var = 0;
						@endphp
						@foreach ($_answers_eval as $answer => $value)
							@if ($value['codigo_grupo_item_eval'] == 58)
								<tr>
									<td class="id-table"> @php echo "C" . $i++ @endphp </td>
									<td class="description-table"> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
									<td class="scoring-table"> @php echo $value['respuesta'] @endphp </td>
								</tr>
								@php
									$var = $var + $value['respuesta'];
								@endphp
							@endif
						@endforeach
						@php
							$average = $var / 6;
						@endphp
					</tbody>
					<tfoot>
						<tr>
							<th colspan="2" class="average-sc-1">Promedio</th>
							<td class="scoring-table"> @php echo round($average,1); @endphp </td>
						</tr>
					</tfoot>
				</table>
			</div>
			<div>
				@include('emails.diagnosis.siinovapdf.scoring-1', ['answers_eval' => $_answers_eval])
			</div>
		</main>
	</body>
</html>