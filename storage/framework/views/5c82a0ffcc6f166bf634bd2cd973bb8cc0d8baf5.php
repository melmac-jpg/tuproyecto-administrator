<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<!-- Meta, title, CSS, favicons, etc. -->
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="csrf-token" content="<?php echo e(csrf_token()); ?>" />

<title>Administración | <?php echo e(session('institution')->nombre_institucion); ?></title>

<link rel="shortcut icon" href="<?php echo e(session('metatags')->favicon ? session('metatags')->favicon : 'http://static.tuproyecto.com/images/institutions/favicon.ico.png'); ?>" />
<link rel="icon" type="image/x-icon" href="<?php echo e(session('metatags')->favicon ? session('metatags')->favicon : 'http://static.tuproyecto.com/images/institutions/favicon.ico.png'); ?>">
<meta name="description" content="<?php echo e(session('institution')->descripcion_institucion); ?>">



<link href="<?php echo e(elixir('css/all.css')); ?>" rel="stylesheet">
<link href="<?php echo e(elixir('css/app.css')); ?>" rel="stylesheet">