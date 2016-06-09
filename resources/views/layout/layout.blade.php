<!DOCTYPE html>
<html lang="en">
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
		<meta charset="utf-8">
		<meta http-equiv="X-UA-Compatible" content="IE=edge">
		<meta name="viewport" content="width=device-width, initial-scale=1">

		<title>Gentallela Alela! | </title>

		{{-- App css --}}
		<link href="{{ asset("/css/app.css") }}" rel="stylesheet">
	</head>

	<body class="nav-md">
		<div class="container body">
			<div class="main_container">
	        	{{-- Side Menu --}}
	        	<div class="col-md-3 left_col">
	        		@include('layout.sidemenu')
	        	</div>

	        	{{-- Header --}}
		        <div class="top_nav">
		        	@include('layout.header')
		        </div>

		        {{-- Page content --}}
		        <div class="right_col" role="main">
		        	@yield('content')
		        </div>
	        	
	        	{{-- Footer --}}
		        <footer>
		        	@include('layout.footer')
		        </footer>
			</div>
	    </div>

    	{{-- Libraries so: foundation, underscore, backbone, etc --}}
	    <script src="{{ asset("/js/vendor.js") }}"></script>
	    {{-- App --}}
	    <script src="{{ asset("/js/app.js") }}"></script>
	</body>
</html>