<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
		{{-- Format title --}}
		@if(isset($title)) <title>{{ $title }}</title> @endif
		<style type="text/css">
			body {
				font-size: 9;
				font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
				font-weight: normal;
			}

			@page {
				margin-top: 40px;
				margin-right: 76px;
				margin-left: 76px;
				margin-bottom: 76px;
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

			.title{
				font-size: 12px;
				font-weight: bold;
				text-align: center;
			}

			.company {
				font-size: 16px;
				font-weight: bold;
				text-align: center;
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

			.rtable {
				width: 100%;
			}

			.rtable th {
				border: 1px solid black;
				padding-left: 2px;
			}

			.rtable td, th {
				height: 19px;
			}

			.rtable tr:nth-child(even) {
				background-color: #f2f2f2
			}
		</style>
	</head>
	<body>
		@if(isset($type) && $type == 'PDF')
			<table class="global">
				<thead>
					<tr>
						<td class="center">
							<img src="{{ session('institution')->logo_reporte_institucion ? session('institution')->logo_reporte_institucion : session('institution')->logo_institucion }}">
						</td>
					</tr>
				</thead>
			</table>
		@endif

		@if(isset($title))
			<table class="global">
				<thead>
					<tr>
						<td class="company">{{ session('institution')->nombre_institucion }}</td>
					</tr>
					@if(isset($title) && trim($title) != '')
						<tr>
							<td class="title">{{ $title }}</td>
						</tr>
					@endif
				</thead>
			</table>
			<br/>
		@endif

		@yield('content')
	</body>
</html>