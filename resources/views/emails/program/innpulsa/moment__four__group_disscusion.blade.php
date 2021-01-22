@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
        Recibe un afectuoso saludo de iNNpulsa Colombia y el programa Aldea.
    </p>
    <p style="text-align:justify">
        Gracias por aceptar la invitación para participar del Reto 2: ¡Conversa con Expertos! del programa Aldea de iNNpulsa Colombia, como experto evaluador.
    </p>
    <p style="text-align:justify">
        En el archivo adjunto podrás conocer sobre la dinámica del conversatorio y los elementos para tener en cuenta en esta actividad, es importante llevar a cabo todas las recomendaciones.
    </p>
    <p style="text-align: justify">
        El proceso de evaluación se realiza por medio de la plataforma de Aldea a la cual podrás ingresar en el siguiente link <a href="http://aldeainnpulsa.com/"> http://aldeainnpulsa.com/ </a> con los siguientes datos:
    </p>
    <p style="text-align: justify">
        <b>Usuario:</b> "Correo registrado en plataforma"
    </p>
    <p style="text-align: justify">
        <b>Clave:</b> Aldea123! (o la establecida por usted)
    </p>
    <br>
    <p style="text-align: justify">
        Agradecemos puedas traer tu equipo de computo para realizar el proceso de evaluación.
    </p>
    <p style="text-align: justify">
        A continuación, encuentras el lugar, fecha, hora y emprendimientos a evaluar:
    </p>
    <div>
        <table class="table table-striped table-bordered">
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Lugar</th>
                    <th>Modalidad</th>
                    @if ($_meet) <th> Meet </th> @endif
                    <th>Emprendimiento</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{{ $_date }}</td>
                    <td>{{ $_hour }}</td>
                    <td>{{ $_place }}</td>
                    <td>{{ $_modality }}</td>
                    @if ($_meet)
                        <th> <a href="{{ $_meet }}"> {{ $_meet }} </a> </th>
                    @endif
                    <td>{{ $_register }}</td>
                </tr>
            </tbody>
        </table>
    </div><br>
    <p>Saludos cordiales,</p>
    Equipo ALDEA<br>
    iNNpulsa Colombia
@stop
