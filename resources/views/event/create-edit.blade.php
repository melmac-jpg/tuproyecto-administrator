{{-- views/event/create-edit.blade.php --}}
@extends('event.event')

@section('event.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_content" id="section-content">
				<div class="" role="tabpanel" data-example-id="togglable-tabs">
					@if(isset($event))
					<div class="x_title title">
						<ul class="nav navbar-right panel_toolbox">
							<li>
								<a href="{{ route('evento.index') }}"><i class="fa fa-chevron-left"></i> Atrás</a>
							</li>
						</ul>
					</div>
                    <ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
                    	<li role="presentation" class="active"><a href="#tab_event" id="event-tab" role="tab" data-toggle="tab" aria-expanded="true">Evento</a>
                        </li>
                        <li role="presentation"><a href="#tab_organizers" role="tab" id="organizers-tab" data-toggle="tab" aria-expanded="false">Organizadores</a>
                        </li>
                        <li role="presentation"><a href="#tab_paticipants" role="tab" id="paticipants-tab" data-toggle="tab" aria-expanded="false">Participantes</a>
                        </li>
						@if( Auth::user()->ability('super-admin,admin', 'view,create,remove', ['module'  => '/contenidocanal']) )
	                        <li role="channel"><a href="#tab_channels" role="tab" id="channels-tab" data-toggle="tab" aria-expanded="false">Canales</a>
	                        </li>
						@endif
						<li role="seo"><a href="#tab_seo" id="seo-tab" role="tab" data-toggle="tab" aria-expanded="true">SEO</a>
						</li>
                  	</ul>
					@else
						<div class="x_title">
							<h2>Evento</h2>
							<ul class="nav navbar-right panel_toolbox">
								<li>
									<a href="{{route('evento.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
								</li>
							</ul>
							<div class="clearfix"></div>
						</div>
					@endif
					<div id="myTabContent" class="tab-content">
				  		<div role="tabpanel" class="tab-pane fade active in" id="tab_event" aria-labelledby="event-tab">
							<div class="well">
								{!! Form::open(array('route' => null,'id' => 'form-event', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Nombre <span class="required">*</span></label>
											<input type="text" name="nombre_evento" id="nombre_evento" class="form-control" value="{{ (isset($event)) ? $event->nombre_evento : '' }}" required data-parsley-maxlength="100">
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Fecha inicio <span class="required">*</span></label>
											<input type="text" name="fecha_evento" id="fecha_evento" class="form-control datepicker"  data-inputmask="'mask':'9999-99-99'" value="{{ (isset($event)) ? $event->fecha_evento : '' }}" required>
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Hora inicio</label>
											<div class="form-group">
								                <div class='input-group date datetimepicker'>
								                    <input type='text' class="form-control" name="hora_inicio_evento" id="hora_inicio_evento" value="{{ (isset($event)) ? $event->hora_inicio_evento : '' }}"/>
								                    <span class="input-group-addon">
								                        <i class="glyphicon glyphicon-time"></i>
								                    </span>
								                </div>
								            </div>
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Fecha fin</label>
											<input type="text" name="fecha_fin_evento" id="fecha_fin_evento" class="form-control datepicker"  data-inputmask="'mask':'9999-99-99'" value="{{ (isset($event)) ? $event->fecha_fin_evento : '' }}" >
										</div>
										<div class="col-md-2 col-sm-4 col-xs-12">
											<label>Hora fin</label>
											<div class="form-group">
												<div class='input-group date datetimepicker'>
													<input type='text' class="form-control" name="hora_fin_evento" id="hora_fin_evento" value="{{ (isset($event)) ? $event->hora_fin_evento : '' }}"/>
													<span class="input-group-addon">
														<i class="glyphicon glyphicon-time"></i>
													</span>
												</div>
											</div>
										</div>
									</div>
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Lugar</label>
											<input type="text" name="lugar_evento" id="lugar_evento" class="form-control" value="{{ (isset($event)) ? $event->lugar_evento : '' }}" >
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Url evento organizador</label>
											<input type="text" name="url_evento_organizador" id="url_evento_organizador" class="form-control" value="{{ (isset($event)) ? $event->url_evento_organizador : '' }}" >
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Calendario <span class="required">*</span></label>
											<select type="text" name="codigo_calendario" id="codigo_calendario" class="form-control" required>
												<option value="">Seleccione...</option>
												@foreach ($calendars as $calendar)
													<option value="{{ $calendar->codigo_calendario }}" @if(isset($event) && $calendar->codigo_calendario == $event->codigo_calendario) selected @endif >{{ $calendar->nombre_calendario }}</option>
												@endforeach
											</select>
										</div>
									</div>
									<div class="row">
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Tipo <span class="required">*</span></label>
											<select type="text" name="codigo_tipo_evento_calendario" id="codigo_tipo_evento_calendario" class="form-control" required>
												<option value="">Seleccione...</option>
												@foreach ($eventType as $value)
													<option value="{{ $value->codigo_tipo_evento_calendario }}" @if(isset($event) && $value->codigo_tipo_evento == $event->codigo_tipo_evento) selected @endif>{{ $value->nombre_tipo_evento }}</option>
												@endforeach
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Ciudad <span class="required">*</span></label>
											<select name="codigo_ciudad" id="codigo_ciudad" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('ciudades.index') }}" data-placeholder="Selecciona una ciudad" placeholder="Selecciona una ciudad" data-initial-value="{{ (isset($event)) ? $event->codigo_ciudad : '' }}" required>
											</select>
										</div>
										<div class="col-md-4 col-sm-4 col-xs-12">
											<label>Privacidad contenido <span class="required">*</span></label>
											<select type="text" name="codigo_privacidad_contenido" id="codigo_privacidad_contenido" class="form-control" required>
												<option value="">Seleccione...</option>
												@foreach ($privacyContent as $value)
													<option value="{{ $value->id }}" @if(isset($event) && $value->id == $event->codigo_privacidad_contenido) selected @endif>{{ $value->text }}</option>
												@endforeach
											</select>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12 col-xs-12">
											<label>Descripción <span class="required">*</span></label>
											<textarea name="resumen_evento" id="resumen_evento" class="form-control" data-parsley-maxlength="255" value="{{ isset($event) ? $event->resumen_evento : '' }}" required>{{ isset($event) ? $event->resumen_evento : '' }}</textarea>
										</div>
									</div>
									<div class="row">
										<div class="col-md-12 form-group">
											<label>Contenido <span class="required">*</span></label>
											<section id="event-project-editor">
												{{-- Render component pulse-editor --}}
												<input type="hidden" name="descripcion_evento" value="{{ (isset($event)) ? $event->descripcion_evento : '' }}" required>
											</section>
										</div>
									</div>
									<br>
									<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
										<button type="submit" class="btn btn-success btn-block">{{ (isset($event)) ? 'Editar' : 'Guardar' }}</button>
									</div>
								{!! Form::close() !!}
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_organizers" aria-labelledby="organizers-tab">
							<div id="wrapper-render-organizers">
								{!! Form::open( array('action' => null, 'data-abide' => '', 'id' => 'form-add-organizers-event', 'data-parsley-validate' => '') ) !!}
									<div class="row">
										<div class="col-xs-12">
											<div class="form-group">
												<!-- Table themes course -->
												<fieldset class="well panel-section-form" name="fields_organizers-event" id="fields_organizers-event">
													<div class="form-group">
														<div class="row">
															<div class="col-md-12 col-xs-12" >
																<div class="x_panel">
																	<div class="row">
																		<div class="col-md-4 col-md-offset-4 col-sm-11 col-xs-9">
																			<label>Organizadores <span class="required">*</span></label>
																			<select name="codigo_patrocinador" id="codigo_patrocinador" class="form-control choice-select-autocomplete" data-ajax--url="{{ route('patrocinador.index') }}"  data-placeholder="Seleccione..." placeholder="Seleccione..." data-param="list" style="width: 100%">
																			</select>
																		</div>
																		<div class="col-md-1 col-sm-1 col-xs-2">
																			<div class="round-button">
																				<div class="round-button-circle">
																					<a href="" title="Crear organizador" class="round-button">
																						<i class="fa fa-plus"></i>
																					</a>
																				</div>
																			</div>
																		</div>
																	</div>
																	<br>
																	<div class="text-center">
																		<button type="submit" class="btn btn-success" title="Agregar organizador"><i class="fa fa-plus"></i> Agregar</button>
																	</div>
																</div>
															</div>
														</div>
														<div class="row">
															<div class="col-md-12 col-xs-12" >
																<div class="x_panel">
																	<div class="row">
																		<div class="col-md-6 col-md-offset-3 col-xs-12" >
																			<div class="x_panel">
																				<div class="row">
																					<div class="col-md-10 col-sm-10 col-xs-9">
																						<h4 class="panel-title">
																							<strong>Nombre</strong>
																						</h4>
																					</div>
																					<div class="col-md-2 col-sm-2 col-xs-3">
																						<h4 class="panel-title">
																							<strong>Acción</strong>
																						</h4>
																					</div>
																				</div>
																			</div>
																			<div class="">
																			  	<ul class="to_do">
																					{{-- Render item them course id:item-organizers-tpl --}}
																				</ul>
																			</div>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</div>
												</fieldset>
												<!-- end Table themes coruse-->
											</div>
										</div>
									</div>
								{!! Form::close() !!}
							</div>
						</div>
						<div role="tabpanel" class="tab-pane fade" id="tab_paticipants" aria-labelledby="paticipants-tab">
							<div id="participants-event-grid">
								{{-- Render template id="participants-event-grid-tpl" --}}
							</div>
						</div>
						@if( Auth::user()->ability('super-admin,admin', 'view,create,remove', ['module'  => '/contenidocanal']) )
							<div role="tabpanel" class="tab-pane fade" id="tab_channels" aria-labelledby="channels-tab">
								<div id="section-channel-content">
									{{-- Tempalete id=multiselect-channel-content-tpl --}}
								</div>
							</div>
						@endif
						<div role="seo" class="tab-pane fade" id="tab_seo" aria-labelledby="seo-tab">
							<div class="well">
								<div class="row">
									<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
										<label>Título</label>
										<input type="text" class="form-control" value="{{ (isset($event)) ? $event->nombre_evento : '' }}" readonly>
									</div>
								</div>
								<div class="row">
									<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
										<label>Contenido</label>
										<textarea class="form-control" data-parsley-maxlength="200" value="{{ (isset($event)) ? $event->descripcion_evento : '' }}" readonly>{{ (isset($event)) ? strip_tags($event->descripcion_evento) : '' }}</textarea>
									</div>
								</div>
								<ul id="seo_social" class="nav nav-tabs bar_tabs" data="tabs" role="tablist">
									<li role="general" class="active"><a href="#tab_general" id="general-tab" role="tab" data-toggle="tab" aria-expanded="true">General</a>
									</li>
									<li role="facebook"><a href="#tab_facebook" id="facebook-tab" role="tab" data-toggle="tab" aria-expanded="true">Facebook</a>
									</li>
									<li role="twitter"><a href="#tab_twitter" id="twitter-tab" role="tab" data-toggle="tab" aria-expanded="true">Twitter</a>
									</li>
								</ul>
								<div id="seo_social_content" class="tab-content">
									<div role="general" class="tab-pane fade active in" id="tab_general" aria-labelledby="general-tab">
										<div class="x_panel">
											{!! Form::open(array('route' => null, 'id' => 'form-event-seo-general', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
												<div class="row">
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<label>Slug <small class="red">(se recomienda una vez compartido el link no hacer cambios sobre este atributo.)</small></label>
														<input type="text" name="url_evento" id="url_evento" class="form-control" value="{{ (isset($event)) ? $event->url_evento : '' }}" required>
													</div>
													<div class="col-md-1 col-sm-12 col-xs-12 tp_align-btn">
														<button type="button" class="btn btn-default" data-toggle="tooltip" data-placement="right" title="" data-original-title="Recuerda que al modificar esta propiedad de contenido puedes perder los enlaces que hayas publicado antes del cambio."><i class="fa fa-exclamation"></i></button>
													</div>
												</div>
												<div class="row">
													<div class="col-md-4 col-md-offset-4 col-sm-12 col-xs-12">
														<label>Input Tags</label>
														<input name="tags_evento" id="tags_evento" value="{{ (isset($event)) ? $event->tags : '' }}" class="form-control ui-autocomplete-input"/>
													</div>
												</div>
												<br>
											  	<div class="row">
												  	<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
													  	<button type="submit" class="btn btn-success btn-block">{{ (isset($event)) ? 'Editar' : 'Guardar' }}</button>
												  	</div>
											  	</div>
											{!! Form::close() !!}
										</div>
									</div>
									<div role="facebook" class="tab-pane fade" id="tab_facebook" aria-labelledby="facebook-tab">
										<div class="x_panel">
											{!! Form::open(array('route' => null, 'id' => 'form-event-seo-facebook', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
												<div class="row">
													<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
														<label>Título </label>
														<input type="text" name="titulo_facebook_evento" id="titulo_facebook_evento" class="form-control" value="{{ (isset($event)) ? $event->titulo_facebook_evento : '' }}" >
													</div>
												</div>
												<div class="row">
													<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
														<label>Descripción </label>
														<textarea name="descripcion_facebook_evento" id="descripcion_facebook_evento" class="form-control" data-parsley-maxlength="200" value="{{ (isset($event)) ? $event->descripcion_facebook_evento : '' }}">{{ (isset($event)) ? $event->descripcion_facebook_evento : '' }}</textarea>
													</div>
												</div>
												<div class="row">
													<div class="col-md-12">
														<label>Imágen</label>
														<div class="x_panel">
															{{-- Content crop and uploader image --}}
															<div id="wrap-facebook-uploader-tocrop" class="content-area-crop-image">
																<div class="row __fx-main-content">
																	<div class="col-xs-12 col-md-6 __fx-column">
																		<h5 class="green">Ajustar la imagen:</h5>
																		<div class="clearfix">
																			<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
																			<div id="uploader-facebook-image" class="uploader-facebook-img iuc__image-uploader">
																				<!-- Render image uploader -->
																			</div>
																		</div>
																		<div id="image-crop-facebook" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
																			<img id="img-facebook-tocrop" src="{{ isset($event) ? $event->imagen_facebook_evento : '' }}" class="iuc__image-to-crop" />
																		</div>
																	</div>

																	<div class="col-xs-12 col-md-6 __fx-column">
																		<h5 class="green">Vista previa:</h5>
																		<p class="">Tamaño real de la imagen (780px X 520px)</p>
																		<div id="preview-facebook-img" class="iuc__content-image-preview" style="width:100%">
																			<img id="facebook-preview-tocrop" src="" class="" />
																		</div>
																	</div>
																</div>

																<input type="hidden" name="imagen_facebook_evento" id="imagen_facebook_evento" value="{{ isset($event) ? $event->imagen_facebook_evento : '' }}" >
																<button id="btn-to-crop-facebook" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
															</div>
														</div>
													</div>
												</div>
												<div class="row">
													<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
														<button type="submit" class="btn btn-success btn-block">{{ (isset($event)) ? 'Editar' : 'Guardar' }}</button>
													</div>
												</div>
											{!! Form::close() !!}
										</div>
									</div>
									<div role="twitter" class="tab-pane fade" id="tab_twitter" aria-labelledby="twitter-tab">
										<div class="x_panel">
											{!! Form::open(array('route' => null, 'id' => 'form-event-seo-twitter', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
												<div class="row">
													<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
														<label>Título </label>
														<input type="text" name="titulo_twitter_evento" id="titulo_twitter_evento" class="form-control" value="{{ (isset($event)) ? $event->titulo_twitter_evento : '' }}" >
													</div>
												</div>
												<div class="row">
													<div class="col-md-6 col-md-offset-3 col-sm-12 col-xs-12">
														<label>Descripción </label>
														<textarea name="descripcion_twitter_evento" id="descripcion_twitter_evento" class="form-control" data-parsley-maxlength="200" value="{{ (isset($event)) ? $event->descripcion_twitter_evento : '' }}">{{ (isset($event)) ? $event->descripcion_twitter_evento : '' }}</textarea>
													</div>
												</div>
												<div class="row">
													<div class="col-md-12">
														<label>Imágen</label>
														<div class="x_panel">
															{{-- Content crop and uploader image --}}
															<div id="wrap-twitter-uploader-tocrop" class="content-area-crop-image">
																<div class="row __fx-main-content">
																	<div class="col-xs-12 col-md-6 __fx-column">
																		<h5 class="green">Ajustar la imagen:</h5>
																		<div class="clearfix">
																			<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
																			<div id="uploader-twitter-image" class="uploader-twitter-img iuc__image-uploader">
																				<!-- Render image uploader -->
																			</div>
																		</div>
																		<div id="image-crop-twitter" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
																			<img id="img-twitter-tocrop" src="{{ isset($event) ? $event->imagen_twitter_evento : '' }}" class="iuc__image-to-crop" />
																		</div>
																	</div>

																	<div class="col-xs-12 col-md-6 __fx-column">
																		<h5 class="green">Vista previa:</h5>
																		<p class="">Tamaño real de la imagen (780px X 520px)</p>
																		<div id="preview-twitter-img" class="iuc__content-image-preview" style="width:100%">
																			<img id="twitter-preview-tocrop" src="" class="" />
																		</div>
																	</div>
																</div>

																<input type="hidden" name="imagen_twitter_evento" value="{{ isset($event) ? $event->imagen_twitter_evento : '' }}" required>
																<button id="btn-to-crop-twitter" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
															</div>
														</div>
													</div>
												</div>
												<div class="row">
													<div class="col-md-2 col-md-offset-5 col-sm-4 col-sm-offset-4 col-xs-12">
														<button type="submit" class="btn btn-success btn-block">{{ (isset($event)) ? 'Editar' : 'Guardar' }}</button>
													</div>
												</div>
											{!! Form::close() !!}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	{{-- Render template participants grid --}}
	<script type="text/template" id="participants-event-grid-tpl">
		<div id="participant-list-event">
		  	<div class="well">
	            {!! Form::open(array('route' => null,'id' => 'form-filter-event', 'class' =>'')) !!}
					<div class="row">
		                <div class="col-md-4 col-md-offset-2 col-sm-12 col-xs-12 form-group">
				        	<label>Email</label>
				            <input type="text" id="correo_electronico" name="correo_electronico" class="form-control">
				        </div>
					    <div class="col-md-4 col-sm-12 col-xs-12 form-group">
					        <label>Número de documento</label>
                            <input type="text" name="identificacion_usuario" id="identificacion_usuario" class="form-control">
                     	</div>
                    </div>

                    <div class="text-center">
                  		<button type="button" class="btn btn-primary btn-search">Buscar</button>
						<button type="button" class="btn btn-default btn-clear">Limpiar</button>
		            </div>
			    {!! Form::close() !!}
		   	</div>
			<br/>
            <!-- start user participants -->
            <div class="table-responsive">
				<table id="participants-event-search-table" class="table table-striped table-bordered" data-page-length="15">
					<thead>
						<tr>
							<th>Nombre</th>
							<th>Correo electrónico</th>
							<th>Número de documento</th>
							<th>Número de celular</th>
							<th>Asistió</th>
						</tr>
					</thead>
					<tbody>
						<!-- Render view  -->
					</tbody>
				</table>
			</div>
      	</div>
	</script>

	{{-- template item organizers --}}
	<script type="text/template" id="item-organizers-tpl">
		<% typeof(codigo_organizador_evento) !== "undefined" || (codigo_organizador_evento = this.model.cid);  %>
		<div class="row">
			<div class="col-md-10 col-sm-10 col-xs-9">
				<h4><%- nombre_patrocinador %></h4>
			</div>
			<div class="col-md-2 col-sm-2 col-xs-3">
				<button title="Eliminar organizador" class="btn btn-primary btn-xs danger remove-theme">
					<i class="glyphicon glyphicon-trash"></i>
				</button>
			</div>
		</div>
	</script>

	{{-- Template section option channel --}}
	<script type="text/template" id="form-modal-tpl">
		<div class="row">
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Nombre <span class="required">*</span></label>
				<input type="text" name="nombre_patrocinador" id="nombre_patrocinador" class="form-control" required>
			</div>
			<div class="col-md-6 col-sm-6 col-xs-12">
				<label>Imagen <span class="required">*</span></label>
				<input type="text" name="imagen_patrocinador" id="imagen_patrocinador" class="form-control" required>
			</div>
		</div>
	</script>
@stop
