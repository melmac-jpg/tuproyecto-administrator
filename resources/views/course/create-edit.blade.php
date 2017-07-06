{{-- views/course/coursedetail.blade.php --}}
@extends('course.course')

@section('course.content')
	<div class="col-xs-12">
		<div class="x_panel">
			<div class="x_title">
				<h2>Curso</h2>
				<ul class="nav navbar-right panel_toolbox">
					<li>
					<a href="{{route('curso.index')}}"><i class="fa fa-chevron-left"></i> Atrás</a>
					</li>
				</ul>
				<div class="clearfix"></div>
			</div>
			<div class="x_content">
				<div class="well">
					{!! Form::open(array('route' => null,'id' => 'form-course', 'class' =>'form-horizontal', 'data-parsley-validate'=>'')) !!}
						<div class="row">
							<div class="col-md-6 col-sm-6 col-xs-12">
								<label>Título</label>
								<input type="text" name="nombre_curso" id="nombre_curso" class="form-control" value="{{ (isset($course)) ? $course->nombre_curso : '' }}" required>
							</div>
							<div class="col-md-6 col-sm-6 col-xs-12">
								<label>URL</label>
								<input type="text" name="url_curso" id="url_curso" class="form-control" value="{{ (isset($course)) ? $course->url_curso : '' }}" required>
							</div>
						</div>
						<div class="row">
							<div class="col-md-6 col-sm-6 col-xs-12">
								<label>Tipo</label>
								<select type="text" name="landing_contenido" id="landing_contenido" class="form-control" required>
									<<option value="">Seleccione...</option>>
									@foreach ($coursesType as $courseType)
										<option value="{{ $courseType->codigo_tipo_curso }}" {{ (isset($course)) ? ($course->tipo_curso == $courseType->codigo_tipo_curso) ? 'selected' : '' : '' }} >{{ $courseType->nombre_tipo_curso }}</option>
									@endforeach
								</select>
							</div>
							<div class="col-md-6 col-sm-6 col-xs-12">
								<label>Categoría</label>
								<select type="text" name="codigo_categoria_curso" id="codigo_categoria_curso" class="form-control">
									<option value="">Seleccione...</option>
									@foreach ($courseCategories as $courseCategory)
										<option value="{{ $courseCategory->codigo_categoria_curso }}" {{ (isset($course)) ? ($course->codigo_categoria_curso == $courseCategory->codigo_categoria_curso) ? 'selected' : '' : '' }}>{{ $courseCategory->nombre_categoria_curso }}</option>
									@endforeach
								</select>
							</div>
						</div>
						<div class="row">
							<div class="col-md-12 col-xs-12">
								<label>Descripción</label>
								<textarea name="descripcion_curso" id="descripcion_curso" class="form-control" data-parsley-maxlength="200" value="{{ (isset($course)) ? $course->descripcion_curso : '' }}" required>{{ (isset($course)) ? $course->descripcion_curso : '' }}</textarea>
							</div>
						</div>
						<div class="row">
							<div class="col-md-12">
								<label>Imágen</label>
								<div class="x_panel">
									{{-- Content crop and uploader image --}}
									<div id="wrap-course-uploader-tocrop" class="content-area-crop-image">
										<div class="row __fx-main-content">
											<div class="col-xs-12 col-md-6 __fx-column">
												<h5 class="green">Ajustar la imagen:</h5>
												<div class="clearfix">
													<p class="pull-left">Arrastra el cuadrado para cambiar la posición y el tamaño.</p>
													<div id="uploader-article-img" class="uploader-article-img iuc__image-uploader">
														<!-- Render image uploader -->
													</div>
												</div>
												<div id="image-crop-course" class="iuc__content-image-to-crop image-area-drop" iuc__drop-area-text="Arrastra una imagen aquí" style="width:100%">
													<img id="img-course-tocrop" src="{{ isset($course) ? $course->imagen_curso : '' }}" class="iuc__image-to-crop" />
												</div>
											</div>

											<div class="col-xs-12 col-md-6 __fx-column">
												<h5 class="green">Vista previa:</h5>
												<p class="">Tamaño real de la imagen (651px X 423px)</p>
												<div id="preview-article-img" class="iuc__content-image-preview" style="width:100%">
													<img id="course-preview-tocrop" src="" class="" />
												</div>
											</div>
										</div>

										<input type="hidden" name="imagen_curso" value="{{ isset($course) ? $course->imagen_curso : '' }}" required>
										<button id="btn-to-crop" class="btn btn-primary pull-right"><i class="fa fa-scissors fa-lg fa-fw"></i> Recortar imagen</button>
									</div>
								</div>
							</div>
						</div>
						<div class="text-center">
							<button type="submit" class="btn btn-success">{{ (isset($course)) ? 'Editar' : 'Guardar' }}</button>
						</div>
					{!! Form::close() !!}
				</div>
			</div>
		</div>
	</div>
@stop
