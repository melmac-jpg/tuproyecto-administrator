{{-- views/article/index.blade.php --}}
@extends('article.article')

@section('article.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Contenido <small>Lista</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div id="content-form-article-filter" class="well">
					{!! Form::open(array('route' => null,'id' => 'form-article-filter', 'class' =>'form-horizontal')) !!}
						<div class="row">
							<div class="col-md-4 col-md-offset-4">
								<label>Título</label>
								<input type="text" name="nombre_contenido" id="nombre_contenido" class="form-control">
							</div>
						</div>
						<br>
						<div class="col-md-7 col-md-offset-5">
							<button type="button" class="btn btn-default btn-search">Buscar</button>
							<button type="button" class="btn btn-default clean-filters">Limpiar</button>
							<a href="{{ route('contenido.create') }}" class="btn btn-success btn-create">Crear</a>
						</div>
					{!! Form::close() !!}
				</div>
				<br/>

				<!-- start articles -->

				<div id="article-list">
					<ul id="list-content" class="list-unstyled msg_list">
						{{-- Render article list --}}
					</ul>
                </div>
				<ul class="inline-list-grid no-bullet align-center">
					<li>
						<div class="wrap-result-count">
							{{-- Render browse result count template --}}
						</div>
					</li>
					<li>
						<div class="wrap-pagination">
							{{-- Render Pagination--}}
						</div>
					</li>
				</ul>

				<!-- end articles -->
			</div>
		</div>
	</div>
@stop
