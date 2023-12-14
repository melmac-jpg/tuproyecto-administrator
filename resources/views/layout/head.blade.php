<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<!-- Meta, title, CSS, favicons, etc. -->
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="csrf-token" content="{{ csrf_token() }}" />

<title>Administración | {{ session('institution')->nombre_institucion }}</title>

<link rel="shortcut icon" href="{{ session('metatags')->favicon ? session('metatags')->favicon : 'https://static.tuproyecto.com/images/institutions/favicon.ico.png' }}" />
<link rel="icon" type="image/x-icon" href="{{ session('metatags')->favicon ? session('metatags')->favicon : 'https://static.tuproyecto.com/images/institutions/favicon.ico.png' }}">
<meta name="description" content="{{ session('institution')->descripcion_institucion }}">


{{-- App css --}}
<link href="{{ elixir('css/all.css') }}" rel="stylesheet">
<link href="{{ elixir('css/app.css') }}" rel="stylesheet">
