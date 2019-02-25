<!DOCTYPE html>
<html lang="en">
    <head>
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>

        <?php echo $__env->make('layout.head', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>
    </head>

    <body class="login">
        <div>
            <div class="login_wrapper">
                <div class="animate form login_form">

                    <?php if(count($errors) > 0): ?>
                        <div class="alert alert-warning alert-dismissible fade in" role="alert">
                            <?php $__currentLoopData = $errors->all(); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $error): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                                <?php echo e($error); ?>

                            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
                        </div>
                    <?php endif; ?>


                    <section class="login_content">
                        <form method="POST" action="<?php echo e(route('login')); ?>" accept-charset="UTF-8" id="form-login-account">
                            <?php echo e(csrf_field()); ?>


                            <h1>Administración</h1>
                            <div>
                                <input type="text" name="correo_electronico" class="form-control input-sm" placeholder="Email" value="<?php echo e(old('correo_electronico')); ?>" required />
                            </div>
                            <div>
                                <input type="password" name="password" class="form-control input-sm" placeholder="Contraseña" required />
                            </div>
                            <div>
                                <button type="submit" class="btn btn-default widget-login-recaptcha" data-key-recaptcha="<?php echo e($institution->clave_sitio_captcha ?: config('tuproyecto.grecatcha_api_key')); ?>"><?php echo e(trans('app.login')); ?></button>
                            </div>

                            <div class="separator">
                                <div class="clearfix"></div>
                                <div>
                                    <img src="<?php echo e($institution->logo_institucion); ?>" alt="<?php echo e($institution->nombre_institucion); ?>"><br>
                                    <p>©2016 Todos los derechos reservados <a href="http://tuproyecto.com" title="TuProyecto.com" target="_blank">TuProyecto</a></p>
                                </div>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </div>

        <script>window.document.url = "<?php echo e(URL::to('/')); ?>";</script>
        <script>window.document.platform = "<?php echo e(URL::to($institution->url_institucion)); ?>";</script>
        
        <script src="<?php echo e(elixir('js/vendor.js')); ?>"></script>
        
        <script src="<?php echo e(elixir('js/component.js')); ?>"></script>
        
        <script src="<?php echo e(elixir('js/app.js')); ?>"></script>
    </body>
</html>