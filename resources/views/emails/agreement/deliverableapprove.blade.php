@extends('emails.layout')

@section('content')
	<p>
    Una vez realizada la revisión a los entregables correspondientes al servicio {{ $_project }} prestado a {{ $_purchaser }} nos permitimos informar que estos cumplen con lo definido en el acuerdo de negociación, por lo cual pueden proceder a facturar conforme a las indicaciones dadas en la guía de facturación.
    A continuación, podrá encontrar la documentación requerida para el pago del servicio por parte de iNNpulsa Colombia:
	</p>
  <ul>
    <li>
      <a href="{{ $_urldocumentapprove }}"> Acta de aprobación </a>
    </li>
    @if(isset($_urlagreementaprove) && !empty($_urlagreementaprove))
    <li>
      <a href="{{ $_urlagreementaprove }}"> Acta de aprobación de pago </a>
    </li>
    @endif
  </ul>
  <p>
    Recuerde que para facturar debe tener en cuenta los documentos señalados anteriormente y adjuntar en el módulo de entregables de la plataforma el documento previo a la radicación de la factura.
  </p>
@stop
