@extends('layout.layout')

@section('content')

	<section id="report-convocatoria-rutan-wrapper">
		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Reporte único Ruta N</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
	                	@if (session('message'))
						    <div class="alert alert-info">
						        {{ session('message') }}
						    </div>
						@endif
					  	<div class="well">
							{!! Form::open(['route' => null,'id' => 'form-assignment-filter', 'class' =>'']) !!}
								<div class="row">
									<div class="col-md-3 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12  text-center">
										<input type="hidden" name="codigo_convocatoria" value="{{ App\Models\Core\Convocatoria::getProgram('invitation_entrepreneurs') }}">
										<button
											type="submit"
											class="btn btn-block btn-success"
											id="report_convocatoria_rutan"
											>
											Reporte único 209
										</button>
									</div>
								</div>
							{!! Form::close() !!}
                		</div>
	           		</div>
        		</div>
    		</div>
		</div>
	</section>

	{{-- confirms messages templates --}}
	<script type="text/template" id="confirm-export-data-tpl">
		<div>¿Estás seguro de exportar reporte?</div>
	</script>

@stop
