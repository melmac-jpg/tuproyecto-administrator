<div class="left_col scroll-view">
	<div class="navbar nav_title" style="border: 0;">
		<a href="{{ route('dashboard') }}" class="site_title">
			<img src="{{ session('institution')->logo_admin_institucion ? session('institution')->logo_admin_institucion : session('institution')->logo_institucion }}" alt="{{ session('institution')->nombre_institucion }}">
			<span>{{ session('institution')->sigla_institucion }}</span>
		</a>
	</div>

	<div class="clearfix"></div>

	<div class="profile clearfix">
		<div class="profile_pic">
			<img src="{{ Auth::user()->imagen_usuario }}" alt="{{ Auth::user()->nombre_usuario }}" class="img-circle profile_img" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')">
		</div>
		<div class="profile_info">
			<span>{{ trans('app.welcome') }}</span>
			<h2>{{ Auth::user()->nombre_usuario }}</h2>
		</div>
	</div>
	<br />

	<div id="sidebar-menu" class="main_menu_side hidden-print main_menu">
		<div class="menu_section">
			<h3>General</h3>
			<ul class="nav side-menu">
				<li>
					<a href="{{ route('dashboard') }}"><i class="fa fa-home"></i> {{ trans('app.home') }}</a>
				</li>
				<li>
					<a><i class="fa fa-lock"></i>Seguridad<span class="fa fa-chevron-down"></span></a>
					<ul class="nav child_menu">
						<li>
							<a href="{{ route('usuario.index') }}">Usuarios</a>
						</li>
						<li>
							<a href="{{ route('rol.index') }}">Roles</a>
						</li>
					</ul>
				</li>
				<li>
					<a><i class="fa fa-bullhorn"></i>Convocatorias<span class="fa fa-chevron-down"></span></a>
					<ul class="nav child_menu">
						<li>
							<a href="{{ route('convocatoria.index') }}">Ofertas</a>
						</li>
						<li>
							<a href="{{ route('evaluacion.index') }}">Evaluaciones</a>
						</li>
						<li>
							<a href="{{ route('evaluacion.asignacion.index') }}">Asignaciones</span></a>
						</li>
					</ul>
				</li>
				<li>
					<a><i class="fa fa-shopping-cart"></i>Marketplace<span class="fa fa-chevron-down"></span></a>
					<ul class="nav child_menu">
						<li>
							<a href="{{ route('marketplace.index') }}">Productos</a>
						</li>
						<li>
							<a href="{{ route('marketplace.transacciones.index') }}">Transacciones</a>
						</li>
						<li>
							<a href="{{ route('marketplace.vouchers.index') }}">Vouchers</a>
						</li>
						<li>
							<a href="{{ route('marketplace.asignaciones.index') }}">Asignaciones</a>
						</li>
					</ul>
				</li>
				<li>
					<a><i class="fa fa-handshake-o"></i>Mentorías<span class="fa fa-chevron-down"></span></a>
					<ul class="nav child_menu">
						<li>
							<a href="{{ route('mentoria.index') }}">Asesorías</a>
						</li>
						<li>
							<a href="{{ route('mentoria.mentores.index') }}">Mentores</a>
						</li>
					</ul>
				</li>
				<li>
					<a href="{{ route('contenido.index') }}"><i class="fa fa-newspaper-o"></i>Contenido</a>
				</li>
				<li>
					<a href="{{ route('curso.index') }}"><i class="fa fa-graduation-cap"></i>Cursos</a>
				</li>
				<li>
					<a><i class="fa fa-group"></i>Comunidad <span class="fa fa-chevron-down"></span> </a>
					<ul class="nav child_menu">
						<li>
							<a href="{{ route('comunidad.categoria.index') }}">Categorías</a>
						</li>
						<li>
							<a href="{{ route('comunidad.canal.index') }}">Canales</a>
						</li>
					</ul>
				</li>
				{{--<li>
					<a href="{{ route('formulario.index') }}"><i class="fa fa-list-alt"></i>Formularios</a>
				</li>--}}
				<li>
					<a href="{{ route('notificacion.output.index') }}"><i class="fa fa-bell"></i>Notificaciones</a>
				</li>
				<li>
					<a href="{{ route('evento.index') }}"><i class="fa fa-calendar"></i>Eventos</a>
				</li>
				<li>
					<a><i class="fa fa-file-text-o"></i>Reportes <span class="fa fa-chevron-down"></span> </a>
					<ul class="nav child_menu">
						<li>
							<a href="{{ route('reportes.monitoreo12.index') }}">Monitoreo reto 1.2</a>
						</li>
						<li>
							<a href="{{ route('reportes.monitoreo.index') }}">Reporte único</a>
						</li>
						<li>
							<a href="{{ route('reportes.seguimiento.index') }}">Seguimiento convocatoria</a>
						</li>
						<li>
							<a href="{{ route('reportes.votos.index') }}">Votos</a>
						</li>
					</ul>
				</li>
			</ul>
		</div>
	</div>
</div>
