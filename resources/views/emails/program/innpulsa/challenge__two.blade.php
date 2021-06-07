@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
        De antemano queremos agradecerte por permitirnos conocer tu emprendimiento
	</p>
    <p style="text-align:justify">
        <b> {{ $_entity_name }} </b>
    </p>
    <p>
        Después de pasar por el Reto 1 ¡Conozcámonos! y el Reto 2 ¡Conversa con Expertos!, queremos compartirte algunas recomendaciones de nuestra terna de expertos que permitirán fortalecer tu emprendimiento:
    </p>
    <ul>
        @foreach ($_recomendations as $recomendation)
            <li> {{ $recomendation->comentario_resultado_evaluacion }} </li>
        @endforeach
    </ul>
    <p>
        De acuerdo con lo anterior y basados en los criterios de evaluación establecidos en los términos de la invitación a participar en el programa ALDEA, queremos informarte que tu emprendimiento obtuvo una calificación de <b> {{ $_score }} </b> puntos de los 70 mínimos requeridos, por lo cual ahora haces parte del Reto 3 ¡Conéctate con tu Asesor!, con la asignación de una Llave de Acceso por valor de <b> {{ money_format('%i', $_total_keys) }} </b> para adquirir servicios en una o varias de las siguientes temáticas con las que podrás potenciar el crecimiento de tu emprendimiento:
    </p>
    <ul>
        @foreach ($_categories as $category)
            @if ($category->selected)
                <li> {{ $category->nombre_categoria_producto }} </li>
            @endif
        @endforeach
    </ul>
    <p>
        Ten en cuenta que el acceso a los servicios antes mencionados se encuentra sujeto a que cumplas con los requisitos de vinculación de clientes/ contrapartes, establecidos por Fiducoldex como vocero de la Unidad de Gestión de Crecimiento Empresarial – iNNpulsa Colombia, así como la suscripción  de la carta de compromiso a favor de la Unidad, la celebración del acuerdo de negociación con el asesor de servicios que selecciones y su aprobación por parte de la Unidad de Gestión de Crecimiento Empresarial.
    </p>
    <p>
        En este sentido te estaremos contactando próximamente para informarte sobre los servicios ofrecidos por los diferentes asesores habilitados previamente por iNNpulsa Colombia en las temáticas priorizadas, así como el proceso, requisitos y documentos requeridos para acceder a los mismos.
    </p>
    <p>
        Asimismo, nos estaremos comunicando contigo para que hagas parte de las actividades que se adelantarán desde la comunidad de emprendedores ALDEA.
    </p>
    <br>
    @include('emails.calltoaction', ['label' => 'Carga aquí los documentos', 'action' => "$_inst_url$url_action", 'color' => $_inst_color])
    <p>
        Gracias por hacer parte de ALDEA. ¡Emprendedores de Alto Impacto!
    </p>
    <p class="justify">Cordial saludo,</p>
    <br>
    <img src="https://s3-us-west-2.amazonaws.com/static.tuproyecto.com/images/institutions/innpulsa/firma.jpg">
    <br>
    <b>AMÉRICA MARÍA CASTIBLANCO</b>
    <br>
    Vicepresidenta de Emprendimiento y Aceleración iNNpulsa Colombia<br>
    <p>iNNpulsa Colombia</p>
@stop
