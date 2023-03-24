@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')

    <div>
        <p>
            @for ($i = 1; $i <= 4; $i++)
                &nbsp;
            @endfor
            Estimado emprendedor, a continuación podrá observar el resumen del diagnóstico obtenido:
        </p>
    </div>

    <br>

    <table class="table-bgc" >
        <thead>
            <tr><th class="left">INNOVACIÓN CONCEPTUAL Y FOCALIZADA</th></tr>
        </thead>
    </table>

    <script type="text/template" id="diagnosis-tpl">
            <div id="program-preview-diagnosis">
                <div class="inner-panel-diagnosis">
                    <h5 class="inst-color-secondary bold-text">Resultado por criterio</h5>
                    <canvas id="chart-area-diagnosis" width="940" height="450"></canvas>
                </div>
            </div>
    </script>

    <table class="rtable table-info">
        <tr>
        <th>Criterios</th>
        <th>Puntaje Obtenido</th>
        </tr>
        @foreach ($answers as $answer => $value)
            @if ($value['codigo_grupo_item_eval'] == 58)
                <tr>
                    <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                    <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                </tr>
            @endif
        @endforeach
      </table>

    <table class="table-bgc" >
        <thead>
            <tr><th class="left">FOMENTO A LA INNOVACIÓN</th></tr>
        </thead>
    </table>

    <table class="rtable table-info">
        <tr>
        <th>Criterios</th>
        <th>Puntaje Obtenido</th>
        </tr>
        @foreach ($answers as $answer => $value)
            @if ($value['codigo_grupo_item_eval'] == 59)
                <tr>
                    <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                    <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                </tr>
            @endif
        @endforeach
      </table>

      <table class="table-bgc" >
        <thead>
            <tr><th class="left">CONDICIÓN DE LA INNOVACIÓN</th></tr>
        </thead>
    </table>

    <table class="rtable table-info">
        <tr>
        <th>Criterios</th>
        <th>Puntaje Obtenido</th>
        </tr>
        @foreach ($answers as $answer => $value)
            @if ($value['codigo_grupo_item_eval'] == 60)
                <tr>
                    <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                    <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                </tr>
            @endif
        @endforeach
      </table>

      <table class="table-bgc" >
        <thead>
            <tr><th class="left">INNOVACIÓN COLABORATIVA</th></tr>
        </thead>
    </table>

    <table class="rtable table-info">
        <tr>
        <th>Criterios</th>
        <th>Puntaje Obtenido</th>
        </tr>
        @foreach ($answers as $answer => $value)
            @if ($value['codigo_grupo_item_eval'] == 60)
                <tr>
                    <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                    <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                </tr>
            @endif
        @endforeach
      </table>

    <div id="program-preview-diagnostic" class="content">
        <div class="inner-panel-program-review">
            <canvas id="chart-area-result-program" width="940" height="450"></canvas>
        </div>
    </div>

@stop