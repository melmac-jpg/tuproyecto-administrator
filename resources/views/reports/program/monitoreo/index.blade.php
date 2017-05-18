@extends('layout.layout')

@section('content')

	<section id="report-monitoreo-12-wrapper">
		<div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="x_panel">
	                <div class="x_title">
	                	<h2>Reporte monitoreo reto 1.2</h2>
	                    <div class="clearfix"></div>
	                </div>
	                <div class="x_content">
					  	<div class="well">
			                {!! Form::open(['route' => 'reportes.monitoreo.store','id' => 'form-assignment-filter', 'class' =>'']) !!}
							    <div class="row">
							    	<div class="col-md-2 col-md-offset-5">
	                      				<button type="submit" class="btn btn-block btn-success">Generar</button>
									</div>
                    			</div>
							{!! Form::close() !!}
                		</div>
	           		</div>
        		</div>
    		</div>
		</div>
	</section>

@stop
