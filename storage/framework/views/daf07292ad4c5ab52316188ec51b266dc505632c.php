<div class="left_col scroll-view">
	<div class="navbar nav_title" style="border: 0;">
		<a href="<?php echo e(route('dashboard')); ?>" class="site_title">
			<img src="<?php echo e(session('institution')->logo_admin_institucion ? session('institution')->logo_admin_institucion : session('institution')->logo_institucion); ?>" alt="<?php echo e(session('institution')->nombre_institucion); ?>">
			<span><?php echo e(session('institution')->sigla_institucion); ?></span>
		</a>
	</div>
	<div class="clearfix"></div>

	<div class="profile clearfix">
		<div class="profile_pic">
			<img src="<?php echo e(Auth::user()->imagen_usuario); ?>" alt="<?php echo e(Auth::user()->nombre_usuario); ?>" class="img-circle profile_img" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')">
		</div>
		<div class="profile_info">
			<span><?php echo e(trans('app.welcome')); ?></span>
			<h2><?php echo e(Auth::user()->nombre_usuario); ?></h2>
		</div>
	</div>
	<br />

	<div id="sidebar-menu" class="main_menu_side hidden-print main_menu">
		<div class="menu_section">
			<h3>General</h3>
			<ul class="nav side-menu">
				<li>
					<a href="<?php echo e(route('dashboard')); ?>"><i class="fa fa-home"></i> <?php echo e(trans('app.home')); ?></a>
				</li>
				<?php $parents = App\Models\Param\Menu::getParents(App\Models\Param\TipoMenu::getType('admin')); ?>
				<?php $__currentLoopData = $parents; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $parent): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
					<li>
						<a <?php echo e($parent->ruta_menu_institucion ? sprintf('href=%s', url($parent->ruta_menu_institucion)) : ''); ?>>
							<i class="<?php echo e($parent->icono_menu_item); ?>"></i><?php echo e($parent->nombre_item_menu); ?>

							<?php if(!$parent->ruta_menu_institucion): ?>
								<span class="fa fa-chevron-down"></span>
							<?php endif; ?>
						</a>
						<?php $children = App\Models\Param\Menu::getChildren(App\Models\Param\TipoMenu::getType('admin'), $parent->codigo_menu_institucion); ?>
						<?php if($children->count()): ?>
							<ul class="nav child_menu">
								<?php $__currentLoopData = $children; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $son): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<li>
										<a href="<?php echo e(url($son->ruta_menu_institucion)); ?>"><?php echo e($son->nombre_item_menu); ?></a>
									</li>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</ul>
						<?php endif; ?>
					</li>
				<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
			</ul>
		</div>
	</div>
</div>
