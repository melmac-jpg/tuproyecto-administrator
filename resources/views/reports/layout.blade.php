<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
		{{-- Format title --}}
		<title>{{ $title }}</title>
		<style type="text/css">
			body {
				font-size: 9;
				font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
				font-weight: normal;
			}

			@page{
				margin-top: 35px;
				margin-right: 30px;
				margin-left: 30px;
				margin-bottom: 35px;
			}
		</style>
	</head>
	<body>
		<table>
			<thead>
				<tr><td>Hola mundo</td></tr>
			</thead>
		</table>
		<br/>

		@yield('content')
	</body>
</html>