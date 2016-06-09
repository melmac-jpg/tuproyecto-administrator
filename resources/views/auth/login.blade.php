<!DOCTYPE html>
<html lang="en">
	<head>
		@include('layout.head')
	</head>

	<body class="login">
		<div>
			<a class="hiddenanchor" id="signup"></a>
			<a class="hiddenanchor" id="signin"></a>

			<div class="login_wrapper">
				<div class="animate form login_form">
					
					@if (count($errors) > 0)
						<div class="alert alert-warning alert-dismissible fade in" role="alert">
							@foreach ($errors->all() as $error)
								{{ $error }}
							@endforeach
						</div>
					@endif


					<section class="login_content">
						<form method="POST" action="{{ route('auth.login') }}" accept-charset="UTF-8" id="form-login-account">
							{{ csrf_field() }}

							<h1>Administración</h1>
							<div>
								<input type="text" name="correo_electronico" class="form-control" placeholder="Email" value="{{ old('correo_electronico') }}" required />
							</div>
							<div>
								<input type="password" name="password" class="form-control" placeholder="Contraseña" required />
							</div>
							<div>
								<button type="submit" class="btn btn-default">Log in</button>
							</div>

							{{-- <div class="separator">
								<div>
									<p>©2016 {{ session('institution')->nombre_institucion }}.</p>
								</div>
							</div> --}}

							<div class="separator">
								<div class="clearfix"></div>
								<div>
									<img src="{{ session('institution')->logo_institucion }}" alt="{{ session('institution')->nombre_institucion }}"><br>
									<p>©2016 Todos los derechos reservados <a href="http://tuproyecto.com" title="TuProyecto.com">TuProyecto</a></p>
								</div>
							</div>
						</form>
					</section>
				</div>
			</div>
		</div>

		@include('layout.scripts')
	</body>
</html>