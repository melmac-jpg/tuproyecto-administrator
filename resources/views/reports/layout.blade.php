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

			@page {
				margin-top: 35px;
				margin-right: 30px;
				margin-left: 30px;
				margin-bottom: 35px;
			}

			.left {
				text-align: left;
			}

			.right {
				text-align: right;
			}

			.center{
				text-align: center;
			}

			.global {
				width: 100%;
			}

			.global td {
				padding: 3px 5px;
			}

			.global th {
				padding-bottom: 5px;
				text-align: left;
			}

			.title {
				font-size: 18px;
				text-align: center;
				background: #2b4c7c;
				color: #FFFFFF;
				vertical-align: middle;
				width: 20px
			}

			.subtitle {
				font-size: 13px;
				font-weight: bold;
				text-align: left;
				color: #2b4c7c;
				text-decoration: underline;
			}

			.currency {
				text-align: right;
			}
		</style>
	</head>
	<body>
		<table class="global">
			<thead>
				<tr>
					<td><img src="https://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/institutions/innpulsa/innpulsa-logo-icono-inn-50x27.png"></td>
				</tr>
				<tr>
					<td class="title">{{ $title }}</td>
				</tr>
			</thead>
		</table>
		<br/>

		@yield('content')
	</body>
</html>