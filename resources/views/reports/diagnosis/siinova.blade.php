@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')

    <div id="program-preview-diagnostic" class="content">
        <div class="inner-panel-program-review">
            <h5 class="inst-color-secondary bold-text">INNOVACIÓN CONCEPTUAL Y FOCALIZADA</h5>

            
            <canvas id="chart-area-result-program" width="940" height="450"></canvas>
        </div>

        <div class="inner-panel-program-review">
            <h5 class="inst-color-secondary bold-text">FOMENTO A LA INNOVACIÓN</h5>
            <canvas id="chart-area-result-program" width="940" height="450"></canvas>
        </div>

        <div class="inner-panel-program-review">
            <h5 class="inst-color-secondary bold-text">CONDICIÓN DE LA INNOVACIÓN</h5>
            <canvas id="chart-area-result-program" width="940" height="450"></canvas>
        </div>

        <div class="inner-panel-program-review">
            <h5 class="inst-color-secondary bold-text">INNOVACIÓN COLABORATIVA</h5>
            <canvas id="chart-area-result-program" width="940" height="450"></canvas>
        </div>

        <div class="inner-panel-program-review text-justify">

{{--             <h5 class="inst-color-secondary bold-header">Gestión administrativa</h5>
            <div class="text-md lighter-text"><%= report.data_admin_management.texto_respuesta %></div>
            <br />

            <h5 class="inst-color-secondary bold-header">Gestión humana y cultura de la innovación</h5>
            <div class="text-md lighter-text"><%= report.data_human_management.texto_respuesta %></div>
            <br />

            <h5 class="inst-color-secondary bold-header">Gestión financiera</h5>
            <div class="text-md lighter-text"><%= report.data_financial_management.texto_respuesta %></div>
            <br />

            <h5 class="inst-color-secondary bold-header">Gestión comercial</h5>
            <div class="text-md lighter-text"><%= report.data_commercial_management.texto_respuesta %></div>
            <br />

            <h5 class="inst-color-secondary bold-header">Gestión de la producción</h5>
            <div class="text-md lighter-text"><%= report.data_production_management.texto_respuesta %></div>
            <br /> --}}
        </div>
    </div>

@stop