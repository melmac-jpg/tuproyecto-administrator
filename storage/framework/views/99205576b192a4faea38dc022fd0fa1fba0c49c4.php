<!DOCTYPE html>
<html lang="en">
	<head>
		<?php echo $__env->make('layout.head', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
		<script>
			/**
			* default image
			* @parem  imgEl Element
			* @param  imgDefault String default image url
			*/
			function imageDefault (imgEl, imgDefault) { imgDefault || (imgDefault = ''); if (imgEl.getAttribute('src') != imgDefault) imgEl.setAttribute('src', imgDefault); }
		</script>
	</head>

	<body class="<?php echo e(Cookie::get('menu_toggle', 'nav-md')); ?>">
		<div class="container body">
			<div class="main_container">
	        	
	        	<div class="col-md-3 left_col">
	        		<?php echo $__env->make('layout.sidemenu', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
	        	</div>

	        	
		        <div class="top_nav">
		        	<?php echo $__env->make('layout.header', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
		        </div>

		        
		        <div class="right_col" role="main">
		        	<div id="loading-admin-app" class="modal fade" role="dialog" aria-hidden="true"></div>
		        	<?php echo $__env->yieldContent('content'); ?>

		        	
					<?php echo $__env->make('layout.templates', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>

					
					<?php echo $__env->make('public.modalbase', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
		        </div>

	        	
		        <footer>
		        	<?php echo $__env->make('layout.footer', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
		        </footer>
			</div>
	    </div>

		<script>window.document.url = "<?php echo e(URL::to('/')); ?>";</script>
		<script>window.document.platform = "<?php echo e(URL::to(session('institution')->url_institucion)); ?>";</script>
		
		<script src="<?php echo e(elixir('js/vendor.js')); ?>"></script>
		
		<script src="<?php echo e(elixir('js/component.js')); ?>"></script>
		
		<script src="<?php echo e(elixir('js/app.js')); ?>"></script>
		
		 <?php if(Auth::check() && $app->environment('production')): ?> 
			<script src="<?php echo e(elixir('js/realtime.js')); ?>"></script> 
		<?php endif; ?> 
	</body>
</html>
