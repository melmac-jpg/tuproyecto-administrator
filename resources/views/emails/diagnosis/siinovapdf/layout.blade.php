<html>
	<head>
		<style>
			/** Define the margins of your page **/
			@page {
			margin: 100px 25px;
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
				background-color: #ffffff;
				color: white;
				text-align: center;
				line-height: 35px;
			}
			table, th, td {
				border: 1px solid rgb(184, 178, 178);
				border-collapse: collapse;
				font-family: Arial, Helvetica, sans-serif;
				font-size: 15px;
				width: 100%;
			}
			th {
				text-align: left;
				border: 1px solid #ddd;
				padding: 8px;
			}
			td {
				background-color: #d9d9d9;
				color: black;
				border: 1px solid #ddd;
				padding: 8px;
			}
			h5 {
				font-family: Arial, Helvetica, sans-serif;
				font-size: 15px;
			}
		</style>
	</head>

	<body>
		<header>
			<img src="{{ $institution_logo }}" alt="Encabezado"  width="50" height="50">
		</header>
		<main>
			<h5 style="text-align: center">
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

			@include('emails.diagnosis.siinovapdf.datosbasicossiinova')
		</main>
	</body>
</html>