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
				{{--*/ $parents = App\Models\Param\Menu::getParents(App\Models\Param\TipoMenu::getType('admin')); /*--}}
				@foreach ($parents as $parent)
					<li>
						<a {{ $parent->ruta_menu_institucion ? sprintf('href=%s', url($parent->ruta_menu_institucion)) : ''}}>
							<i class="{{ $parent->icono_menu_item }}"></i>{{ $parent->nombre_item_menu }}
							@if($parent->tipo_menu_institucion == App\Models\Param\Menu::getType('parent'))
								<span class="fa fa-chevron-down"></span>
							@endif
						</a>
						{{--*/ $children = App\Models\Param\Menu::getChildren(App\Models\Param\TipoMenu::getType('admin'), $parent->codigo_menu_institucion); /*--}}
						@if($children->count())
							<ul class="nav child_menu">
								@foreach ($children as $son)
									<li>
										<a href="{{ url($son->ruta_menu_institucion) }}">{{ $son->nombre_item_menu }}</a>
									</li>
								@endforeach
							</ul>
						@endif
					</li>
				@endforeach
			</ul>
		</div>
	</div>
</div>
