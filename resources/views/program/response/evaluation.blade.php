@extends('program.program')

@section('program.content')

<div class="row">
    <div class="col-md-12 col-sm-12 col-xs-12">
        <div class="x_panel">
            <div class="x_title">
                <h2>Vista <small>Respuestas</small></h2>
                <ul class="nav navbar-right panel_toolbox">
                    <li>
                        <a href="{{ route('convocatoria.show', ['convocatoria' => $program]) }}"><i class="fa fa-chevron-left"></i> Atrás</a>
                    </li>
                </ul>
                <div class="clearfix"></div>
                <ul id="myTab" class="nav nav-tabs bar_tabs" role="tablist">
                    <li role="group_one" class="active"><a href="#tab_group_one" id="group-one-tab" role="tab" data-toggle="tab" aria-expanded="true">Innovación</a>
                    </li>
                    <li role="group_two"><a href="#tab_group_two" role="tab" id="group-two-tab" data-toggle="tab" aria-expanded="false">Escalabilidad</a>
                    </li>
                    <li role="group_three"><a href="#tab_group_three" id="group-three-tab" role="tab" data-toggle="tab" aria-expanded="true">Tracción</a>
                    </li>
                    <li role="group_four"><a href="#tab_group_four" id="group-four-tab" role="tab" data-toggle="tab" aria-expanded="true">Equipo</a>
                    </li>
                    <li role="group_five"><a href="#tab_group_five" id="group-five-tab" role="tab" data-toggle="tab" aria-expanded="true">Resumen total</a>
                    </li>
                </ul>
            </div>
            <div id="myTabContent" class="tab-content">
                <div role="group_one" class="tab-pane fade active in" id="tab_group_one" aria-labelledby="group-one-tab">
                    <div class="well">
                        <p><b>Propiedad Intelectual</b></p>
                        <table class="table table-responsive table-bordered">
                            <thead>
                                <tr>
                                    <th><b> Pregunta </b></th>
                                    <th><b> Respuesta </b></th>
                                    <th><b> Puntaje </b></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{!! $propiedad_innovacion->texto_pregunta_encuesta !!}</td>
                                    <td>{{ $propiedad_innovacion->texto_opcion_encuesta }}</td>
                                    <td>{{ $propiedad_innovacion->propiedad_score }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <br>
                        <p><b>Motivo para emprender</b></p>
                        <table class="table table-responsive table-bordered">
                            <thead>
                                <tr>
                                    <th><b> Pregunta </b></th>
                                    <th><b> Respuesta </b></th>
                                    <th><b> Puntaje </b></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{!! $motivo_innovacion->texto_pregunta_encuesta !!}</td>
                                    <td>{{ $motivo_innovacion->texto_opcion_encuesta }}</td>
                                    <td>{{ $motivo_innovacion->motivo_score }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <br>
                        <p><b>Tipo de innovación</b></p>
                        <table class="table table-responsive table-bordered">
                            <thead>
                                <tr>
                                    <th><b> Pregunta </b></th>
                                    <th><b> Respuesta </b></th>
                                    <th><b> Puntaje </b></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{!! $tipo_innovacion->texto_pregunta_encuesta !!}</td>
                                    <td>{{ $tipo_innovacion->texto_opcion_encuesta }}</td>
                                    <td>{{ $tipo_innovacion->tipo_score }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <br>
                        <p><b>Calificación innovación</b></p>
                        <table class="table table-responsive table-bordered">
                            <thead>
                                <tr>
                                    <th><b> Nombre </b></th>
                                    <th><b> Comentario </b></th>
                                    <th><b> Nota </b></th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php $total = 0 ?>
                                @foreach($calificacion_innovacion as $cal)
                                    <?php $total =  $total + $cal->total_scoring ?>
                                    <tr>
                                        <td>{{ $cal->nombre_usuario }}</td>
                                        <td>{{ $cal->comentario_resultado_evaluacion }}</td>
                                        <td>{{ $cal->total_scoring }}</td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                        <p><b>Puntaje Total: {{ $total}}</b></p>
                    </div>
                </div>
                <div role="group_two" class="tab-pane fade" id="tab_group_two" aria-labelledby="group-two-tab">
                    <div class="well">
                        <p><b>Idioma</b></p>
                        <table class="table table-responsive table-bordered">
                            <thead>
                                <tr>
                                    <th><b> Pregunta </b></th>
                                    <th><b> Respuesta </b></th>
                                    <th><b> Puntaje </b></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{!! $idioma_escalabilidad->texto_pregunta_encuesta !!}</td>
                                    <td>{{ $idioma_escalabilidad->texto_opcion_encuesta }}</td>
                                    <td>{{ $idioma_escalabilidad->idioma_score }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <br>
                        <p><b>Metas</b></p>
                        <table class="table table-responsive table-bordered">
                            <thead>
                                <tr>
                                    <th><b> Pregunta </b></th>
                                    <th><b> Respuesta </b></th>
                                    <th><b> Puntaje </b></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{!! $metas_escalabilidad->texto_pregunta_encuesta !!}</td>
                                    <td>{{ $metas_escalabilidad->texto_opcion_encuesta }}</td>
                                    <td>{{ $metas_escalabilidad->metas_score }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div role="group_three" class="tab-pane fade" id="tab_group_three" aria-labelledby="group-three-tab">
                    <div class="well">
                        Tercera
                    </div>
                </div>
                <div role="group_four" class="tab-pane fade" id="tab_group_four" aria-labelledby="group-four-tab">
                    <div class="well">
                        Cuarta
                    </div>
                </div>
                <div role="group_five" class="tab-pane fade" id="tab_group_five" aria-labelledby="group-five-tab">
                    <div class="well">
                        <p><h2> Entry to five group </h2></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<script type="text/template" id="program-response-detail-tpl">
    //
</script>
@endsection