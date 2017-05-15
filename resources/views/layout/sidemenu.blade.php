<div class="left_col scroll-view">
	<div class="navbar nav_title" style="border: 0;">
		<a href="{{ route('dashboard') }}" class="site_title">
			<img src="{{ session('institution')->logo_admin_institucion ? session('institution')->logo_admin_institucion : session('institution')->logo_institucion }}" alt="{{ session('institution')->nombre_institucion }}" width="50px">
			<span>{{ session('institution')->sigla_institucion }}</span>
		</a>
	</div>

	<div class="clearfix"></div>

	<div class="profile">
		<div class="profile_pic">
			<img src="{{ Auth::user()->imagen_usuario }}" alt="{{ Auth::user()->nombre_usuario }}" class="img-circle profile_img">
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
				<li><a><i class="fa fa-home"></i> {{ trans('app.home') }} <span class="fa fa-chevron-down"></span></a>
					<ul class="nav child_menu">
						<li><a href="{{ route('convocatoria.index') }}">Convocatorias</a></li>
						<li><a href="{{ route('evaluacion.index') }}">Evaluaciones</a></li>
						<li><a href="{{ route('evaluacion.asignacion.index') }}">Asignaciones</a></li>
						<li><a>Marketplace<span class="fa fa-chevron-down"></span></a>
	                        <ul class="nav child_menu">
	                            <li class="sub_menu">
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
                        	<a>Reportes <span class="fa fa-chevron-down"></span> </a>
	                        <ul class="nav child_menu">
	                            <li class="sub_menu">
	                            	<a href="{{ route('reportes.monitoreo12.index') }}">Monitoreo reto 1.2</a>
	                            </li>
	                            <li class="sub_menu">
	                            	<a href="{{ route('reportes.monitoreo.index') }}">Reporte único</a>
	                            </li>
	                        </ul>
                        </li>
						<li><a href="{{ route('usuario.index') }}">Usuarios</a></li>
					</ul>
				</li>
			</ul>
		</div>
	</div>
</div>
