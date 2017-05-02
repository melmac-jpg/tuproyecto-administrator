@extends('emails.layout')

@section('content')
	<p style="text-align:justify">
		Nos emociona mucho informarte que has superado el Segundo Reto de Aldea  "Conversa con Expertos" y por tanto has sido seleccionado(a) para participar en el Tercer Reto "Conéctate con tu Asesor".
	</p>

	<p style="text-align:justify">
		En la comunicación adjunta podrás encontrar las recomendaciones dadas por nuestra terna de expertos, el valor de la llave de acceso y las categorías de servicio en las cuales puedes usarla.
	</p>

	<p style="text-align:justify">
		Para hacer efectivo este beneficio debes surtir previamente un proceso de vinculación de clientes, por tanto debes cargar en el siguiente link de la plataforma a más tardar el día xxxxx los siguientes documentos:
		<ul>
			<li>Registro Único Tributario - RUT.</li>
			<li>Certificado de existencia y representación legal.</li>
			<li>Fotocopia de cédula del representante legal por ambas caras.</li>
			<li>Certificación de aportes de seguridad social y parafiscales.</li>
		</ul>
	</p>

	<br />
	@include('emails.calltoaction', ['label' => 'Carga aquí los documentos', 'action' => "$_inst_url$_url_action", 'color' => $_inst_color])

	<p style="text-align:justify">
		Una vez envíes surtas el proceso de vinculación de clientes te informaremos los pasos siguientes.
	</p>

	<p style="text-align:justify">
		Si tienes alguna duda puedes comunicarte al número 7491000 Ext. 1127, 1137, 1066, 1056.
	</p>

	<p style="text-align:justify">
		De nuevo no nos queda más que felicitarte por asumir con nosotros esta aventura.
	</p>
@stop
