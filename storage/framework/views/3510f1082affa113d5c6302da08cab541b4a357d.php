
<?php $articlesCountReview = App\Models\Param\Institucion::find( session('institution')->codigo_institucion )->contador_articulos_pendientes; ?>
<div class="nav_menu">
	<nav class="" role="navigation">
		<div class="nav toggle">
			<a id="menu_toggle"><i class="fa fa-bars"></i></a>
		</div>

		<ul class="nav navbar-nav navbar-right">
			<li class="">
				<a href="javascript:;" class="user-profile dropdown-toggle" data-toggle="dropdown" aria-expanded="false">
					<img src="<?php echo e(Auth::user()->imagen_usuario); ?>" alt="<?php echo e(Auth::user()->nombre_usuario); ?>" onerror="imageDefault(this, '<?php echo e(config('tuproyecto.avatar_image')); ?>')"><?php echo e(Auth::user()->nombre_usuario); ?>

					<span class=" fa fa-angle-down"></span>
				</a>
				<ul class="dropdown-menu dropdown-usermenu pull-right">
					<li>
						<a href="<?php echo e(route('auth.logout')); ?>">
							<i class="fa fa-sign-out pull-right"></i><?php echo e(trans('app.logout')); ?>

						</a>
					</li>
				</ul>
			</li>
			<li role="presentation" class="dropdown">
				<a href="javascript:;" class="dropdown-toggle info-number" data-toggle="dropdown" aria-expanded="false">
					<i class="fa fa-bell-o"></i>
					<?php if($articlesCountReview > 0): ?>
						<span class="badge bg-green"><?php echo e($articlesCountReview > 0 ? 1 : 0); ?></span>
					<?php endif; ?>
				</a>
				<ul id="menu1" class="dropdown-menu list-unstyled msg_list" role="menu">
					<?php if($articlesCountReview > 0): ?>
						<li>
							<a href="<?php echo e(route('contenido.index')); ?>">
								<span class="message target-link">
									<i class="fa fa-newspaper-o"></i> Tienes <?php echo e($articlesCountReview > 0 && $articlesCountReview == 1 ?  "$articlesCountReview artículo" : "$articlesCountReview artículos"); ?> por aprobar
								</span>
							</a>
						</li>
					<?php else: ?>
						<li>
							<div class="text-center">
								<strong>No tienes notificaciones</strong>
							</div>
						</li>
					<?php endif; ?>
				</ul>
			</li>
		</ul>
	</nav>
</div>
