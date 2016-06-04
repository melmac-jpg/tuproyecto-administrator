<!DOCTYPE html>
<html lang="en">
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
		<!-- Meta, title, CSS, favicons, etc. -->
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

	    {{-- <!-- jQuery -->
	    <script src="../vendors/jquery/dist/jquery.min.js"></script>
	    <!-- Bootstrap -->
	    <script src="../vendors/bootstrap/dist/js/bootstrap.min.js"></script>
	    <!-- FastClick -->
	    <script src="../vendors/fastclick/lib/fastclick.js"></script>
	    <!-- NProgress -->
	    <script src="../vendors/nprogress/nprogress.js"></script>
	    <!-- Chart.js -->
	    <script src="../vendors/Chart.js/dist/Chart.min.js"></script>
	    <!-- gauge.js -->
	    <script src="../vendors/bernii/gauge.js/dist/gauge.min.js"></script>
	    <!-- bootstrap-progressbar -->
	    <script src="../vendors/bootstrap-progressbar/bootstrap-progressbar.min.js"></script>
	    <!-- iCheck -->
	    <script src="../vendors/iCheck/icheck.min.js"></script>
	    <!-- Skycons -->
	    <script src="../vendors/skycons/skycons.js"></script>
	    <!-- Flot -->
	    <script src="../vendors/Flot/jquery.flot.js"></script>
	    <script src="../vendors/Flot/jquery.flot.pie.js"></script>
	    <script src="../vendors/Flot/jquery.flot.time.js"></script>
	    <script src="../vendors/Flot/jquery.flot.stack.js"></script>
	    <script src="../vendors/Flot/jquery.flot.resize.js"></script>
	    <!-- Flot plugins -->
	    <script src="js/flot/jquery.flot.orderBars.js"></script>
	    <script src="js/flot/date.js"></script>
	    <script src="js/flot/jquery.flot.spline.js"></script>
	    <script src="js/flot/curvedLines.js"></script>
	    <!-- jVectorMap -->
	    <script src="js/maps/jquery-jvectormap-2.0.3.min.js"></script>
	    <!-- bootstrap-daterangepicker -->
	    <script src="js/moment/moment.min.js"></script>
	    <script src="js/datepicker/daterangepicker.js"></script>

	    <!-- Custom Theme Scripts -->
	    <script src="../build/js/custom.min.js"></script> --}}
	</body>
</html>