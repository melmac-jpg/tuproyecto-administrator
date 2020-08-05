@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
        Recibe un afectuoso saludo de iNNpulsa Colombia y el programa Aldea.
	</p>
	<p style="text-align:justify">
        Como sabes, tu emprendimiento <b>{{ $_entity_name }}</b> ha sido seleccionado para participar en el segundo reto “Conversa con Expertos” del programa Aldea.  Tu cita es el día  <b>{{ $_date }}</b>, en La siguiente dirección: (CALLE 31 # 13A-51 Ofic: 208 Edificio Panorama (Oficina iNNpulsa Colombia) (No olvides traer un documento de identificación) Recuerda llegar 10 minutos antes de iniciar el conversatorio y traer equipo para proyectar presentación en caso de ser necesario.
	</p>
    <p style="text-align:justify">
        En el archivo adjunto podrás conocer sobre la dinámica del conversatorio y los elementos para tener en cuenta en esta actividad y puntos clave para tu presentación, es importante llevar a cabo todas las recomendaciones.
    </p>
    <p style="text-align:justify">
        El no asistir al segundo reto “Conversa con Expertos”, redundará en la pérdida de la oportunidad de acceder a los beneficios, excepto debida justificación y aceptación por parte de iNNpulsa Colombia. Si decides abandonar el proceso, no podrás recibir los beneficios del programa ALDEA.
    </p>
    <p style="text-align:justify">
        Bienvenido al segundo reto “Conversa con Expertos”, ¡nuestros mejores deseos! 
    </p>
    <p>Saludos cordiales,</p>
    Equipo ALDEA<br>
    iNNpulsa Colombia
@stop
