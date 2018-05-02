<div class="nav_menu">
	<nav class="" role="navigation">
		<div class="nav toggle">
			<a id="menu_toggle"><i class="fa fa-bars"></i></a>
		</div>

		<ul class="nav navbar-nav navbar-right">
			<li class="">
				<a href="javascript:;" class="user-profile dropdown-toggle" data-toggle="dropdown" aria-expanded="false">
					<img src="{{ Auth::user()->imagen_usuario }}" alt="{{ Auth::user()->nombre_usuario }}" onerror="imageDefault(this, '{{ config('tuproyecto.avatar_image') }}')">{{ Auth::user()->nombre_usuario }}
					<span class=" fa fa-angle-down"></span>
				</a>
				<ul class="dropdown-menu dropdown-usermenu pull-right">
					<li>
						<a href="{{ route('auth.logout') }}">
							<i class="fa fa-sign-out pull-right"></i>{{ trans('app.logout') }}
						</a>
					</li>
				</ul>
			</li>
		</ul>
	</nav>
</div>
