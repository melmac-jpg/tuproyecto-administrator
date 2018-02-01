@extends('layout.layout')

@section('content')
	<section id="marketplaces-wrapper">
		<section id="marketplaces-evaluation-content">
			<div class="row">
				<div class="col-md-12 col-sm-12 col-xs-12">
					<div class="x_panel">
						<div class="x_title">
							<h2>Detalle<small>Evaluación</small></h2>
							<ul class="nav navbar-right panel_toolbox">
								<li>
									<a href="{{route('marketplace.transacciones.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
								</li>
							</ul>
							<div class="clearfix"></div>
						</div>
						<div class="x_content">
							<div class="" role="tabpanel" data-example-id="togglable-tabs">
								<ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
									<li role="presentation" class="active">
										<a href="#tab_agreement_deliverables" role="tab" id="deliverables-tab" data-toggle="tab" aria-expanded="true">Entregables</a>
									</li>
									<li role="presentation">
										<a href="#tab_agreement_evaluacion" role="tab" id="evaluation-tab" data-toggle="tab" aria-expanded="true">Evaluación</a>
									</li>
									<li role="presentation">
										<a href="#tab_agreement_proveedor" role="tab" id="evaluation-tab" data-toggle="tab" aria-expanded="false">Proveedor</a>
									</li>
									<li role="presentation">
										<a href="#tab_agreement_comprador" role="tab" id="evaluation-tab" data-toggle="tab" aria-expanded="false">Comprador</a>
									</li>
								</ul>
								<div id="myTabContent" class="tab-content">
									<div role="tabpanel" class="tab-pane fade active in" id="tab_agreement_deliverables" aria-labelledby="profile-tab">
										<div id="wrapper-sale-agreement-deliverables" class="panel panel-default">
											<!-- Tab panes -->
											<div class="tab-content">
												<div class="tab-pane active" id="entregables">
													<!-- Table deliverable agreement-->
													<div class="row">
														<div class="col-md-8 col-sm-6 col-xs-12 col-md-offset-2">
															<div class="table-responsive">
																<table class="table table-striped jambo_table bulk_action" ><!-- data table table-striped no-margin-->
																	<thead>
																		<tr>
																			<th colspan="100%" class="text-center">Entregables</th>
																		</tr>
																		<tr>
																			<th class="text-left">Entregables acordados</th>
																			<th class="text-right">Adjuntos</th>
																		</tr>
																	</thead>
																	<tbody>
																		@foreach($entregables as $entregable)
																			<tr>
																				<td class="text-left" >
																					{{ $entregable->descripcion_entregable }}
																				</td>
																				<td class="text-right" >
																					@if( $entregable->direccion_adjunto != null)
																						<a href="{{ $entregable->direccion_adjunto }}"> {{ $entregable->nombre_adjunto }} <span class="glyphicon glyphicon-download-alt" aria-hidden="true"></span></a>
																					@endif
																				</td>
																			</tr>
																		@endforeach
																	</tbody>
																</table>
															</div>
														</div>
													</div>

													<div class="row">
														<div class="col-md-12 col-sm-12 col-xs-12 text-center">
															<div id="wrapper-action-deliverables">
																{{-- render template id="button-action-deliverables-tpl" --}}
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
									<div role="tabpanel" class="tab-pane fade" id="tab_agreement_evaluacion" aria-labelledby="profile-tab">
										<div id="wrapper-sale-agreement-discussion" class="panel panel-default">
											<!-- Tab panes -->
											<div class="tab-content">
												<div class="tab-pane active" id="evaluacion">
													<div class="form-group">
														<div class="row">
															<div class="col-md-8 col-sm-6 col-xs-12 col-md-offset-2">
																<div class="panel-marketplace-purchase-evaluation panel-content radius">
																	<div class="row">
																		<div class="col-md-12">
																			<div class="wrap-icon-marketplace text-center">
																				<span class="marketplace-circle circle-reflex-bottom">
																					<i class="mdi mdi-star"></i>
																				</span>
																			</div>
																			<div class="description-content text-center">
																				<h5 class="lighter-header sky-blue-text title-info">Calificación de la compra</h5>
																				<p>Nos gustaría saber si salió todo bien. Tu comentario es muy importante para el resto de los usuarios.</p>
																			</div>
																		</div>
																	</div>

																	<div class="content-data-list content-data-products-evaluation">
																		<div class="row">
																			<div class="col-md-12">
																				<div class="tile-stats">
																					<div class="col-lg-3 col-md-3 col-sm-6 col-xs-12">
																						<img src="{{$purchase->imagen_producto}}" title="{{$purchase->nombre_producto}}" alt="{{$purchase->nombre_producto}}">
																					</div>
																					<div class="col-lg-8 col-md-8 col-sm-6 col-xs-12">
																					  <h5 class="text-left">{{$purchase->nombre_producto}}</h5>
																					  <p>{{$purchase->resumen_producto}}</p>
																					  <p><b>$ {{ number_format($purchase->valor_total_compra,0,',','.') }}</b></p>
																					</div>
																				</div>
																			</div>
																		</div>
																	</div>

																	<div id="wrapper-form-evaluation">
																		{{-- wrapper render form --}}
																	</div>
																</div>
															</div>
														</div>
													</div>
													<!-- end Table deliverable agreement -->
												</div>
											</div>
											<div class="clearfix"></div>
										</div>
									</div>
									<div role="tabpanel" class="tab-pane fade" id="tab_agreement_proveedor" aria-labelledby="profile-tab">
										<div class="row">
											@if(!is_null($proveedor))
											<div class="col-md-8 col-sm-6 col-xs-12 col-md-offset-2">
												<div class="row">
													<div class="col-md-12">
														<dl id="items-purchase-evaluation" class="list-unstyled">
															@foreach ($proveedor->respuestaevalcompra as $seller)
																<dt>{{ $seller->nombre_item_evaluacion_compra }}</dt>
																<dd>
																	<div class="clearfix">
																		<p class="pull-left">{{ $seller->descripcion_item_eval_compra }}</p>
																		<div class="pull-right stars-rating stars-30 readonly disabled">
																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_5" value="5" @if($seller->valor_respuesta_eval_compra == 5) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_5" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_4" value="4" @if($seller->valor_respuesta_eval_compra == 4) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_4" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_3" value="3" @if($seller->valor_respuesta_eval_compra == 3) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_3" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_2" value="2" @if($seller->valor_respuesta_eval_compra == 2) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_2" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_1" value="1" @if($seller->valor_respuesta_eval_compra == 1) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_1" class="label-terms"><i class="fa fa-star"></i></label>
																		</div>
																	</div>
																</dd>
															@endforeach
														</dl>

													</div>
												</div>
												<div class="ln_solid"></div>
												<div class="row col-equal-height align-bottom">
													<div class="col-md-12">
														<label>Comentario Evaluación Compra:</label>
														<p>{{ $proveedor->evaluacioncompra->cometario_evaluacion_compra }}</p>
													</div>
												</div>
											</div>
											@endif
										</div>
									</div>
									<div role="tabpanel" class="tab-pane fade" id="tab_agreement_comprador" aria-labelledby="profile-tab">
										<div class="row">
											@if(!is_null($comprador))
											<div class="col-md-8 col-sm-6 col-xs-12 col-md-offset-2">
												<div class="row">
													<div class="col-md-12">
														<dl>
															@foreach ($comprador->respuestaevalcompra as $seller)
																<dt>{{ $seller->nombre_item_evaluacion_compra }}</dt>
																<dd>
																	<div class="clearfix">
																		<p class="pull-left">{{ $seller->descripcion_item_eval_compra }}</p>
																		<div class="pull-right stars-rating stars-30 readonly disabled">
																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_5" value="5" @if($seller->valor_respuesta_eval_compra == 5) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_5" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_4" value="4" @if($seller->valor_respuesta_eval_compra == 4) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_4" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_3" value="3" @if($seller->valor_respuesta_eval_compra == 3) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_3" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_2" value="2" @if($seller->valor_respuesta_eval_compra == 2) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_2" class="label-terms"><i class="fa fa-star"></i></label>

																			<input type="radio" name="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}" id="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_1" value="1" @if($seller->valor_respuesta_eval_compra == 1) checked @endif disabled="disabled" class="check-star">
																			<label for="evaluacion_item_compra_{{$seller->codigo_item_evaluacion_compra}}_1" class="label-terms"><i class="fa fa-star"></i></label>
																		</div>
																	</div>
																</dd>
															@endforeach
														</dl>
													</div>
												</div>
												<div class="ln_solid"></div>
												<div class="row col-equal-height align-bottom">
													<div class="col-md-12">
														<label>Comentario Evaluación Compra:</label>
														<p>{{ $comprador->evaluacioncompra->cometario_evaluacion_compra }}</p>
													</div>
												</div>
											</div>
											@endif
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{{-- marketplace dinamic content  --}}
			@yield('marketplace.evaluation.templates')
		</section>
	</section>

	{{-- section comment rejected deliberables --}}
	<script type="text/template" id="comment-reject-deliverables-tpl">
		<label>Describa el por qué se hace la devolución de los entregables. <span class="required">*</span></label>
		<textarea id="comment_reject_deliverables" required="required" class="form-control" name="comment_reject_deliverables" data-parsley-trigger="keyup" data-parsley-maxlength="100" ></textarea>
	</script>

	{{-- template section button action deliverables --}}
	<script type="text/template" id="button-action-deliverables-tpl">
		<% if(codigo_estado == window._tp.getState['confirmed']) { %>
			<button class="btn btn-success btn-approve">Aceptar</button>
			<button class="btn btn-danger btn-reject">Rechazar</button>
		<% } %>
	</script>
@stop
