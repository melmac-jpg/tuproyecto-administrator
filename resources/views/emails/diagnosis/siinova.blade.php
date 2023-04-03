{{--  
<body>

    <main>
      

        <table class="table-bgc-blue" >
            <thead>
                <tr><th class="left" style="color:white">INNOVACIÓN CONCEPTUAL Y FOCALIZADA</th></tr>
            </thead>
        </table>
        <br>
        <div style="text-align: center;" class="inner-panel-program-review">
            <img height="300" src='https://quickchart.io/chart?c={
                type: "radar",
                data: {
                    labels: ["C1", "C2", "C3", "C4", "C5", "C6"],
                    datasets: [{
                        label: "Puntaje (Sigla)",
                        data: [
                            {{ $answers[0]['puntaje'] }},
                            {{ $answers[1]['puntaje'] }},
                            {{ $answers[2]['puntaje'] }},
                            {{ $answers[3]['puntaje'] }},
                            {{ $answers[4]['puntaje'] }},
                            {{ $answers[5]['puntaje'] }},
                        ],
                        backgroundColor: "rgba(62,182,255,0.38)",
                        borderColor: "rgb(39, 167, 221)",
                        pointBackgroundColor: "rgb(39, 167, 221)",
                        pointBorderColor: "rgb(39, 167, 221)",
                        pointHoverBackgroundColor: "black",
                        pointHoverBorderColor: "black",
                        borderWidth: 2,
                        pointRadius: 5
                    },]
                },
                options: {
                    legend: {
                        position: "top",
                        labels: {
                            usePointStyle: true,
                            fontSize: 12,
                            padding: 30,
                            boxWidth: 15
                        }
                    },
                    scale: {
                        ticks: {
                            beginAtZero: true
                        },
                        pointLabels: {
                            fontSize: 12
                        },
                        grid: {
                            color: "black"
                        },
                        angleLines: {
                            color: "black"
                        },
                    }
                }
            }'>
        </div>
        <br><br>
        @php $i = 1 @endphp
        <table class="rtable table-info">
            <tr>
            <th>Sigla</th>
            <th>Criterios</th>
            <th>Puntaje Obtenido</th>
            </tr>
            @foreach ($answers as $answer => $value)
                @if ($value['codigo_grupo_item_eval'] == 58)
                    <tr>
                        <td class = "center"> @php echo "C" . $i++ @endphp </td>
                        <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                        <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                    </tr>
                @endif
            @endforeach
        </table>
    
        <br><br><br><br><br><br><br><br><br><br>
    
        <table class="table-bgc-red" >
            <thead>
                <tr><th class="left" style="color:white">FOMENTO A LA INNOVACIÓN</th></tr>
            </thead>
        </table>
        <br>
        <div style="text-align: center;" class="inner-panel-program-review">
            <img height="300" src='https://quickchart.io/chart?c={
                type: "radar",
                data: {
                    labels: ["C1", "C2", "C3", "C4", "C5", "C6", "C7","C8","C9", "C10"],
                    datasets: [{
                        label: "Puntaje (Sigla)",
                        data: [
                            {{ $answers[6]['puntaje'] }},
                            {{ $answers[7]['puntaje'] }},
                            {{ $answers[8]['puntaje'] }},
                            {{ $answers[9]['puntaje'] }},
                            {{ $answers[10]['puntaje'] }},
                            {{ $answers[11]['puntaje'] }},
                            {{ $answers[12]['puntaje'] }},
                            {{ $answers[13]['puntaje'] }},
                            {{ $answers[14]['puntaje'] }},
                            {{ $answers[15]['puntaje'] }},
    
                        ],
                        backgroundColor: "rgba(189, 136, 136, 0.38)",
                        borderColor: "rgb(209, 48, 47)",
                        pointBackgroundColor: "rgb(209, 48, 47)",
                        pointBorderColor: "rgb(209, 48, 47)",
                        pointHoverBackgroundColor: "black",
                        pointHoverBorderColor: "black",
                        borderWidth: 2,
                        pointRadius: 5
                    },]
                },
                options: {
                    legend: {
                        position: "top",
                        labels: {
                            usePointStyle: true,
                            fontSize: 12,
                            padding: 30,
                            boxWidth: 15
                        }
                    },
                    scale: {
                        ticks: {
                            beginAtZero: true
                        },
                        pointLabels: {
                            fontSize: 12
                        },
                        grid: {
                            color: "black"
                        },
                        angleLines: {
                            color: "black"
                        },
                    }
                }
            }'>
        </div>
        <br><br>
        @php $i = 1 @endphp
        <table class="rtable table-info">
            <tr>
            <th>Sigla</th>
            <th>Criterios</th>
            <th>Puntaje Obtenido</th>
            </tr>
            @foreach ($answers as $answer => $value)
                @if ($value['codigo_grupo_item_eval'] == 59)
                    <tr>
                        <td class = "center"> @php echo "C" . $i++ @endphp </td>
                        <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                        <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                    </tr>
                @endif
            @endforeach
        </table>
    
        <br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>
    
        <table class="table-bgc-green" >
            <thead>
                <tr><th class="left" style="color:white">CONDICIÓN DE LA INNOVACIÓN</th></tr>
            </thead>
        </table>
        <br>
        <div style="text-align: center;" class="inner-panel-program-review">
            <img height="300" src='https://quickchart.io/chart?c={
                type: "radar",
                data: {
                    labels: ["C1", "C2", "C3", "C4", "C5", "C6", "C7","C8","C9", "C10"],
                    datasets: [{
                        label: "Puntaje (Sigla)",
                        data: [
                            {{ $answers[16]['puntaje'] }},
                            {{ $answers[17]['puntaje'] }},
                            {{ $answers[18]['puntaje'] }},
                            {{ $answers[19]['puntaje'] }},
                            {{ $answers[20]['puntaje'] }},
                            {{ $answers[21]['puntaje'] }},
                            {{ $answers[22]['puntaje'] }},
                            {{ $answers[23]['puntaje'] }},
                            {{ $answers[24]['puntaje'] }},
                            {{ $answers[25]['puntaje'] }},
    
                        ],
                        backgroundColor: "rgba(146, 184, 69, 0.38)",
                        borderColor: "rgb(146, 184, 69)",
                        pointBackgroundColor: "rgb(146, 184, 69)",
                        pointBorderColor: "rgb(146, 184, 69)",
                        pointHoverBackgroundColor: "black",
                        pointHoverBorderColor: "black",
                        borderWidth: 2,
                        pointRadius: 5
                    },]
                },
                options: {
                    legend: {
                        position: "top",
                        labels: {
                            usePointStyle: true,
                            fontSize: 12,
                            padding: 30,
                            boxWidth: 15
                        }
                    },
                    scale: {
                        ticks: {
                            beginAtZero: true,
                        },
                        pointLabels: {
                            fontSize: 12
                        },
                        grid: {
                            color: "black"
                        },
                        angleLines: {
                            color: "black"
                        },
                    }
                }
            }'>
        </div>
        <br><br>
        @php $i = 1 @endphp
        <table class="rtable table-info">
            <tr>
            <th>Sigla</th>
            <th>Criterios</th>
            <th>Puntaje Obtenido</th>
            </tr>
            @foreach ($answers as $answer => $value)
                @if ($value['codigo_grupo_item_eval'] == 60)
                    <tr>
                        <td class = "center"> @php echo "C" . $i++ @endphp </td>
                        <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                        <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                    </tr>
                @endif
            @endforeach
        </table>
    
        <br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>
    
        <table class="table-bgc-yellow" >
            <thead>
                <tr><th class="left" style="color:white">INNOVACIÓN COLABORATIVA</th></tr>
            </thead>
        </table>>
        </div>
        <br>
        <div style="text-align: center;" class="inner-panel-program-review">
            <img height="300" src='https://quickchart.io/chart?c={
                type: "radar",
                data: {
                    labels: ["C1", "C2", "C3", "C4"],
                    datasets: [{
                        label: "Puntaje (Sigla)",
                        data: [
                            {{ $answers[26]['puntaje'] }},
                            {{ $answers[27]['puntaje'] }},
                            {{ $answers[28]['puntaje'] }},
                            {{ $answers[29]['puntaje'] }},
    
    
                        ],
                        backgroundColor: "rgba(255, 205, 63, 0.38)",
                        borderColor: "rgb(255, 205, 63)",
                        pointBackgroundColor: "rgb(255, 205, 63)",
                        pointBorderColor: "rgb(255, 205, 63)",
                        pointHoverBackgroundColor: "black",
                        pointHoverBorderColor: "black",
                        borderWidth: 2,
                        pointRadius: 5
                    },]
                },
                options: {
                    legend: {
                        position: "top",
                        labels: {
                            usePointStyle: true,
                            fontSize: 12,
                            padding: 30,
                            boxWidth: 15
                        }
                    },
                    scale: {
                        ticks: {
                            beginAtZero: true,
                        },
                        pointLabels: {
                            fontSize: 12
                        },
                        grid: {
                            color: "black"
                        },
                        angleLines: {
                            color: "black"
                        },
                    }
                }
            }'>
        </div>
        <br><br>
        @php $i = 1 @endphp
        <table class="rtable table-info">
            <tr>
            <th>Sigla</th>
            <th>Criterios</th>
            <th>Puntaje Obtenido</th>
            </tr>
            @foreach ($answers as $answer => $value)
                @if ($value['codigo_grupo_item_eval'] == 61)
                    <tr>
                        <td class = "center"> @php echo "C" . $i++ @endphp </td>
                        <td> @php echo $value['nombre_grup_opc_eval_pregunta'] @endphp </td>
                        <td class = "center"> @php echo $value['respuesta'] @endphp </td>
                    </tr>
                @endif
            @endforeach
        </table>
        <br><br><br>
    
        <table class="table-bgc-gray" >
            <thead>
                <tr><th class="left" style="color:white">CATEGORÍA DE INNOVACIÓN DE LA EMPRESA / ORGANIZACIÓN</th></tr>
            </thead>
        </table>
        <br>
        <div style="text-align: justify">
            <p style="margin-left: 28px">
                {{ $answers[30]['respuesta'] }}
            </p>
        </div>
    </main>
   
</body>

  --}}