{{-- views/article/index.blade.php --}}
@extends('article.article')

@section('article.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Contenido <small>Lsita</small></h2>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div class="well">
					{!! Form::open(array('route' => null,'id' => 'form-article-filter', 'class' =>'form-horizontal')) !!}
						<div class="row">
							<div class="col-md-4 col-md-offset-4 form-group">
								<label>Título</label>
								<input type="text" name="article_title" id="article_title" class="form-control">
							</div>
						</div>
						<div class="col-md-7 col-md-offset-5">
							<button type="submit" class="btn btn-default btn-sm">Buscar</button>
							<button type="button" class="btn btn-default btn-sm btn-clear-filter">Limpiar</button>
						</div>
					{!! Form::close() !!}
				</div>
				<br/>

				<!-- start projects -->
				<div class="table-responsive">
					<table id="article-table" class="table table-striped table-bordered" data-page-length="15">
						<thead>
							<tr>
								<th>Titulo</th>
							</tr>
						</thead>
						<tbody >
							<!-- Render view  -->
						</tbody>
					</table>
				</div>
				<!-- end projects -->
			</div>
		</div>
	</div>
@stop
