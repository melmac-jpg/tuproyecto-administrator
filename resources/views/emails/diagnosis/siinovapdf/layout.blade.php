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
				background-color: #ffffff;
				color: white;
				text-align: center;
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
			}
			h5 {
				font-family: Arial, Helvetica, sans-serif;
				font-size: 12px;
			}
			.title h5 {
				margin-top: 25px;
				text-align: center;
			}
			h6 {
				font-family: Arial, Helvetica, sans-serif;
				font-size: 12px;
			}
		</style>
	</head>

	<body>
		<header>
			<img src="https://lh6.googleusercontent.com/-sS39Uwo7dkk7ZquDKH_GMnwhEWVu1BFj9cN435oPTMAJr4j72SlvkznNr2k61FMe2fLJtPrL5nhkwwZDbKA-KUvaUSMWXuwP3cWNHNYEgXK2EDnnplR58kgIbZLl7X9FrnEQDmhZuw1XUsYD-KcX3c"
				alt="Encabezado"  width="600px" height="50px">
		</header>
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

			@include('emails.diagnosis.siinovapdf.datosbasicos')
			@include('emails.diagnosis.siinovapdf.componenteproductivo')

		</main>
	</body>
</html>