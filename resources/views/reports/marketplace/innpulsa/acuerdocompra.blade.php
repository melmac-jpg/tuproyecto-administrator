@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')
<table class="rtable" border="0" cellspacing="0" cellpadding="0">
    <tbody>        
        <tr>
            <th class="center titleespecial">ANEXO Nº {{ $data->numero_acuerdo_compra }}. DEL CONTRATO DE ASESORÍA No. {{ $data->numero_contrato }} CELEBRADO ENTRE EL BANCO DE COMERCIO EXTERIOR DE COLOMBIA S.A. – BANCOLDEX - VOCERO DEL FIDEICOMISO UNIDAD DE GESTIÓN DE CRECIMIENTO EMPRESARIAL  Y {{ $data->nombre_proveedor }} (EN ADELANTE EL ASESOR), CEDIDO A LA FIDUCIARIA COLOMBIANA DE COMERCIO EXTERIOR S.A. FIDUCOLDEX - EN CALIDAD DE CONTRATANTE</th>
        </tr>        
    </tbody>
</table>
<br>
<p class="justify">Los suscritos, {{ $data->nombre_representante_legal_comprador }} {{ $data->apellido_representante_legal_comprador }}, identificado con la cédula de ciudadanía número {{ $data->identificador_representante_legal_comprador }} expedida en {{ $data->ciudad_id_representante_legal_comprador }} actuando en calidad de Representante Legal de {{ $data->comprador }}, con NIT. {{ $data->nit_comprador }}, quien en adelante se denominará LA EMPRESA y NOMBRE REPRESENTANTE LEGAL ASESOR, identificado con la cédula de ciudadanía número xxxxx expedida en xxx, actuando en calidad de Representante Legal de NOMBRE DE LA EMPRESA con NIT xxxx, quien en adelante se denominará EL ASESOR, hemos acordado celebrar el presente Acuerdo de Negociación el cual se rige por las siguientes cláusulas:</p>
<ol>
	<li class="justify">OBJETIVO DEL ACUERDO DE NEGOCIACIÓN: identificar y consignar las características y particularidades del servicio a ofrecer por parte del ASESOR al EMPRESARIO beneficiario de la llave de acceso otorgada por iNNpulsa Colombia, una vez surtido el proceso de negociación correspondiente, así como las obligaciones de las partes durante la prestación del servicio.</li>
	<li class="justify">NOMBRE DEL SERVICIO HABILITADO POR INNPULSA COLOMBIA: {{ $data->nombre_producto }}</li>
	<li class="justify">DESCRIPCIÓN Y ALCANCE DEL SERVICIO A OFRECER: Conforme al proceso de negociación surtido a continuación se consignan las particularidades del servicio correspondiente:
		<br>
		<br>
		<table class="rtable" border="0" cellspacing="0" cellpadding="0">
			<thead>
				<tr>
					<th class="text-center" colspan="2">ALCANCE DEL SERVICIO</th>
					<th colspan="4">{{ $data->alcance_acuerdo_compra }}</th>
				</tr>
				<tr>
					<th colspan="6">Actividades a cargo del Asesor/Proveedor de Servicios Especializados</th>
				</tr>
				<tr>
					<th class="left"><h4> Actividades a desarrollar</h4></th>
					<th class="center">Responsable</th>			
					<th class="center">No. de sesiones de trabajo presenciales</th>
					<th class="center">No. de sesiones de trabajo virtuales</th>
					<th class="center">Fecha estimada de inicio</th>
					<th class="center">Fecha estimada de terminación</th>
				</tr>
			</thead>
			<tbody>		
				@foreach($data->actividad_acuerdo as $activities)
				<tr>
					<td class="left">{{ $activities->desc_actividad_acuerdo }}</td>
					<td class="center">{{ $activities->resp_comprador_actividad == true ? 'Empresario' :  'Proveedor'}}</td>			
					<td class="center">{{ $activities->sesiones_presencial}}</td>
					<td class="center">{{ $activities->sesiones_virtual}}</td>
					<td class="right">{{ $activities->fecha_inicial_actividad_acuerdo}}</td>
					<td class="right">{{ $activities->fecha_final_actividad_acuerdo}}</td>
				</tr>
				@endforeach
			</tbody>
		</table>
		<br>
		<table class="rtable" border="0" cellspacing="0" cellpadding="0">
			<thead>
				<tr>
					<th class="text-center"> Entregables acordados</th>
				</tr>		
			</thead>
			<tbody>		
				@foreach($data->entregable_acuerdo as $deliverable)
				<tr>
					<td class="left">{{ $deliverable->descripcion_entregable }}</td>			
				</tr>
				@endforeach
			</tbody>
		</table>
		<br>
		<table class="rtable" border="0" cellspacing="0" cellpadding="0">
			<thead>
				<tr>
					<th class="text-center"> Resultados a lograr</th>
				</tr>		
			</thead>
			<tbody>						
				<tr>
					<td class="left">{{ $data->resultados_acuerdo_compra}}</td>			
				</tr>				
			</tbody>
		</table>
		
	</li>
	<li class="justify">PLAZO: La prestación del servicio tendrá un plazo de hasta xxxxx meses, contados a partir de la fecha de firma del presente documento. Plazo que en ningún caso podrá superar el término del contrato suscrito entre INNPULSA COLOMBIA y el Asesor.<br><br>
	Este plazo podrá ser prorrogado por las partes mediante cruce de cartas, previa aprobación de INNPULSA COLOMBIA, con anterioridad al vencimiento del mismo.</li>
	<li class="justify">EQUIPO DE TRABAJO: Para la prestación del servicio las partes disponen del siguiente equipo de trabajo:
		<br>
		<br>
		<table class="rtable" border="0" cellspacing="0" cellpadding="0">
			<thead>
				<tr>
					<th colspan="3" class="text-center">ASESORES</th>
				</tr>
				<tr>
					<th Class="left">Nombre</th>
					<th class="center">Cargo</th>
					<th class="center">Datos de Contacto</th>
				</tr>
			</thead>
			<tbody>
				@foreach($data->asesor_acuerdo as $user_agreement)
					<tr>
						<td lass="left">{{ $user_agreement->nombre_usuario_acuerdo }}</td>
						<td class="center">{{ $user_agreement->cargo_usuario_acuerdo }}</td>
						<td class="center">{{ $user_agreement->correo_usuario_acuerdo }}</td>
					</tr>
				@endforeach
			</tbody>
		</table>
		<p>El equipo de trabajo por parte del asesor debe ser el habilitado previamente por INNPULSA COLOMBIA. En caso de ser un asesor diferente al habilitado, el asesor debe enviar una comunicación formal a INNPULSA COLOMBIA, solicitando la inclusión o cambio en el equipo de trabajo, anexando con ello la hoja de vida y soportes correspondientes. INNPULSA COLOMBIA debe hacer la evaluación a partir del perfil y experiencia del asesor en la prestación del servicio y emitir una comunicación formal autorizando o rechazando la solicitud correspondiente.</p>
	</li>
	<li class="justify">TARIFA NEGOCIADA DEL SERVICIO A OFRECER: 
		<br>
		<br>
		<table class="rtable" border="0" cellspacing="0" cellpadding="0">
			<thead>				
				<tr>
					<th Class="center">Servicio</th>
					<th class="center">Tarifa</th>
					<th class="center">Moneda</th>
					<th class="center">Valor asumido por LA UNIDAD (el cual no podrá superar el valor de la Llave de Acceso)</th>
					<th class="center">Valor asumido por EL EMPRESARIO (en el evento que la tarifa del servicio supere el valor de la Llave de Acceso)</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td class="left">{{ $data->nombre_producto }}</td>
					<td class="right">{{ $data->valor_total_compra }}</td>					
					<td class="center">COP</td>
					<td class="right">$ {{ $data->valor_total_compra }}</td>
					<td class="right">$ 0</td>
				</tr>
				<tr>
					<td class="left"><strong>Total</strong></td>
					<td class="right">&nbsp;</td>
					<td class="center">&nbsp;</td>					
					<td class="right">$ {{ $data->valor_total_compra }}</td>
					<td class="right">$ 0</td>
				</tr>
			</tbody>
		</table>
		<p class="justify">PARÁGRAFO 1: El riesgo cambiario deberá ser asumido por EL EMPRESARIO, en el caso en el que la tarifa del servicio esté expresada en una moneda distinta a pesos colombianos y esta variación signifique un aumento en la tarifa del mismo.</p>		
		<p class="justify">PARÁGRAFO 2: Los valores acordados por los servicios establecidos en el presente anexo no podrán superar en ningún caso las tarifas establecidas por servicio en el contrato suscrito entre el asesor e INNPULSA COLOMBIA.</p>		
	</li>
	<li class="justify">FORMA DE PAGO DEL SERVICIO A OFRECER: El servicio prestado por el ASESOR al EMPRESARIO será pagado por EL EMPRESARIO e INNPULSA COLOMBIA así:
		<ul>
			<li class="justify">Un primer pago a cargo del EMPRESARIO, en el evento que el servicio prestado supere el monto de la llave de acceso y/o el servicio habilitado  y recibo a satisfacción de los siguientes entregables:
				<br>
				<ol>
				@foreach($data->entregable_acuerdo as $deliverable)
					<li>{{ $deliverable->descripcion_entregable }}</li>
				@endforeach
				</ol>
			</li>
			<li class="justify">Un segundo y único pago a cargo de INNPULSA COLOMBIA contra la aprobación del presente Acuerdo por parte del Supervisor designado para el efecto por INNPULSA COLOMBIA, entrega y recibo a satisfacción del servicio correspondiente por parte del EMPRESARIO, la acreditación del pago inicial por parte de EL EMPRESARIO y una vez presentados los siguientes documentos:
				<ul>
					<li class="justify">Informe que evidencie la prestación del servicio conforme a lo consignado en el presente documento. El informe debe incluir como mínimo la ejecución de las actividades correspondientes al servicio prestado y resultados alcanzados, información sobre el desempeño, disposición y compromiso de la empresa que recibe el servicio y las lecciones aprendidas, conclusiones y recomendaciones con sus respectivos soportes (listados de asistencia, evidencias fotográficas, entre otros).</li>
					<li class="justify">Documento que presente la evaluación del servicio realizada por parte del EMPRESARIO, conforme al formato establecido previamente por INNPULSA COLOMBIA en el cual se manifieste expresamente por EL EMPRESARIO el recibo a satisfacción de los servicios.</li>
					<li class="justify">Factura emitida en legal forma conforme a la política de pagos establecida por INNPULSA COLOMBIA previamente informada al ASESOR, en la cual se discrimine por EMPRESARIO atendido los servicios prestados y el precio de los mismos. El pago de las facturas presentadas deberá ser aprobado de manera previa por el supervisor del contrato.</li>
				</ul>
				<p class="justify">PARÁGRAFO: En caso de que el valor del servicio negociado entre el EMPRESARIO y EL ASESOR sea cubierto en su totalidad con el valor de la Llave de Acceso otorgada por INNPULSA COLOMBIA al EMPRESARIO, el cual incluye el IVA, el pago al ASESOR se realizará en único pago a cargo de INNPULSA COLOMBIA contra entrega y recibo a satisfacción de los documentos anteriormente nombrados.</p>
				<p class="justify">El desembolso de los recursos por parte de INNPULSA COLOMBIA se hará contra la prestación de la totalidad de los servicios al EMPRESARIO, por lo tanto, no habrá pagos parciales.</p>
				<p class="justify">Si EL EMPRESARIO no acepta satisfactoriamente la totalidad de los servicios prestados por EL ASESOR, INNPULSA COLOMBIA no hará ningún pago a favor del ASESOR.</p>
			</li>
		</ul>
	</li>
	<li class="justify">LUGAR DE PRESTACIÓN DEL SERVICIO: La prestación del servicio se realizará virtual/presencial en el domicilio que las partes acuerden. (Indicar la modalidad de prestación del servicio en caso de no ser presencial).</li>
	<li class="justify">OBLIGACIONES DEL ASESOR:
		<ol>
			<li class="justify">Prestar el/los servicio (s) habilitados por INNPULSA COLOMBIA conforme al alcance, actividades, número de sesiones de trabajo, entregable, resultados y condiciones pactadas y consignadas en el presente documento, el cual forma parte integral del contrato suscrito entre INNPULSA COLOMBIA y el asesor.</li>
			<li class="justify">Transferir conocimientos y herramientas al EMPRESARIO conforme a los servicios prestados.</li>
			<li class="justify">Identificar e informar a INNPULSA COLOMBIA, las falencias y oportunidades empresariales que permitan el crecimiento de la empresa atendida.</li>
			<li class="justify">Llevar un control de asistencia de las sesiones de trabajo realizadas con el empresario de acuerdo a las condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Socializar con INNPULSA COLOMBIA y EL EMPRESARIO las herramientas e instrumentos requeridos para la prestación del servicio conforme a las condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Documentar adecuadamente cada una de las actividades realizadas que servirán como insumo para la construcción y presentación de los entregables correspondientes a INNPULSA COLOMBIA y al EMPRESARIO.</li>
			<li class="justify">Informar a INNPULSA COLOMBIA el desempeño, disposición y compromiso de la empresa que recibe el servicio.</li>			
		</ol>
	</li>
	<li class="justify">OBLIGACIONES EMPRESARIO:
		<ol>
			<li class="justify">Recibir el/los servicio (s) habilitados por INNPULSA COLOMBIA conforme al alcance, actividades, número de sesiones de trabajo, entregable, resultados y condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Recibir y aplicar los conocimientos y herramientas transferidos por EL ASESOR conforme a los servicios prestados y consignados en el presente documento.</li>
			<li class="justify">Firmar el control de asistencia de las sesiones de trabajo realizadas con el ASESOR de acuerdo a las condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Presentar a INNPULSA COLOMBIA la evaluación del servicio prestado por EL ASESOR.</li>
			<li class="justify">Informar a INNPULSA COLOMBIA el desempeño, disposición y compromiso del ASESOR prestador del servicio.</li>
			<li class="justify">Reconocer y pagar a EL ASESOR la remuneración que le corresponda conforme a la diferencia entre el valor total del servicio seleccionado y el valor aportado por INNPULSA COLOMBIA, de acuerdo con lo establecido en el presente acuerdo de negociación.</li>
			<li class="justify">Asumir por su cuenta y riesgo los gastos no especificados y/o no cubiertos  por INNPULSA COLOMBIA.</li>
			<li class="justify">Autorizar expresa e irrevocablemente a iNNpulsa Colombia para reproducir, distribuir, comunicar públicamente en cualquier forma y por cualquier medio la socialización sobre su experiencia en el programa Aldea de INNPULSA COLOMBIA y para el cual recibió la llave de acceso.</li>
		</ol>
	</li>
	<li class="justify">CONFIDENCIALIDAD DE LA INFORMACIÓN: Las partes se obligan a mantener bajo absoluta confidencialidad y reserva toda la información y documentación que intercambien en desarrollo del servicio, en especial la información entregada por el EMPRESARIO, para lo cual deberán tomar todas las precauciones necesarias y apropiadas para la guarda de la confidencialidad y comunicará a todos sus empleados que puedan tener acceso a dicha información y documentos, que la misma es de carácter estrictamente confidencial y reservado y que por lo tanto, no puede ser divulgado a terceros, ni usada para ningún propósito diferente al consignado en el presente documento.</li>
	<li>PROPIEDAD INTELECTUAL:  Con la suscripción del presente Acuerdo de Negociación EL ASESOR cede a título gratuito a EL EMPRESARIO los derechos patrimoniales de autor que tiene sobre la totalidad de las obras creadas y entregadas en virtud del presente contrato y renuncia a cualquier acción judicial o extrajudicial para exigir algún tipo de titularidad sobre tales derechos.
	<br>
	<br>
	La utilización por parte de EL ASESOR de componentes o aplicaciones desarrollados con anterioridad al presente acuerdo, seguirá siendo propiedad de este, otorgando a EL EMPRESARIO únicamente licencia de uso a perpetuidad sobre las mismas. De tal forma que EL ASESOR conservará la facultad de utilizar para trabajos futuros las metodologías, documentos y herramientas desarrollados por éste.
	<br>
	<br>
	El EMPRESARIO por su parte deberá respetar los derechos de propiedad de la metodología, documentos y herramientas suministradas por EL ASESOR para la prestación del servicio.
	</li>
	<li class="justify">SEGUIMIENTO DEL ACUERDO DE NEGOCIACIÓN: El seguimiento al presente acuerdo será realizado por parte de INNPULSA COLOMBIA, en desarrollo del cual el Supervisor designado cumplirá las siguientes funciones: (i) verificar las actividades ejecutadas por EL ASESOR a través de los entregables presentados por éste. (ii) celebrar reuniones mensuales con EL ASESOR con el fin de revisar los avances y cumplimientos de las condiciones del servicio prestado y de manera aleatoria, presenciar algunas de las sesiones de asesoría para realizar seguimiento a la prestación del servicio, (iii) seguimiento a la evaluación del servicio realizada por parte del EMPRESARIO con base en el formato de evaluación diligenciado por este, (iv) hacer seguimiento a la capacidad operativa del ASESOR teniendo en cuenta los empresarios atendidos y los servicios prestados, (v) controlar que la tarifa del servicio acordada con EL EMPRESARIO, en lo  que respecta a los servicios que se van a pagar con recursos de INNPULSA COLOMBIA, no supere la tarifa ofrecida por EL ASESOR en la ficha de servicio, (vi) Para los eventos que aplique, controlar que el monto de los acuerdos de negociación celebrados por EL ASESOR se encuentre dentro de los límites establecidos por el órgano social respectivo y (vii) Las demás actividades de seguimiento que considere el Supervisor de acuerdo con las características del servicio prestado.
	<br>
	La supervisión que adelante INNPULSA COLOMBIA, se hará sin perjuicio del seguimiento y supervisión que del presente acuerdo efectúe EL EMPRESARIO.</li>
	<li>SOLUCIÓN DE CONFLICTOS: Las partes acuerdan que en caso de suscitarse diferencias en relación con la ejecución o interpretación del presente acuerdo, las mismas convienen en prever todos los medios para resolver amistosamente, sin litigios, cualquier controversia. En caso de no llegar a un acuerdo, las partes acudirán ante la Jurisdicción Ordinaria para que resuelva la controversia existente.</li>	
</ol>
<p class="justify">Para constancia de su celebración se firma este instrumento, en un (1) ejemplar, a los _____ días del mes de ___________ del año ______.</p>
<br>
<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<td class="center">Por</td>
			<td class="center">Por</td>
		</tr>
		<tr>
			<td class="center">EL EMPRESARIO</td>
			<td class="center">EL ASESOR</td>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td class="center"><br><br><br><br>___________________</td>
			<td class="center"><br><br><br><br>___________________</td>
		<tr>
	</tbody>
</table>
<?php /*
<table class="global">
	<thead>
		<tr>
			<td class="title">Vendedor: {{ $data->nombre_vendedor }}</td>
			<td class="title">Comprador: {{ $data->nombre_comprador }}</td>
			<td class="title">Fecha compra: {{ $data->fecha_compra }}</td>
			<td class="title">Fecha aceptación: {{ $data->fecha_acuerdo_aceptacion_compra }}</td>
			<td class="title">Fecha aprobación: {{ $data->fecha_acuerdo_aprobacion_compra }}</td>
		</tr>
	</thead>
</table>
<br/>


<br/>

<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th class="text-center">RESULTADOS A LOGRAR</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>
				{{ $data->resultados_acuerdo_compra}}
			</td>
		<tr>
	</tbody>
</table>
<br/>

<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th colspan="12" class="text-center">ACTIVIDADES</th>
		</tr>
		<tr>
			<th class="left" colspan="4"><h4> Actividades a desarrollar</h4></th>
			<th class="center" colspan="2">Responsable</th>
			<th class="center"colspan="1" >Fecha inicio</th>
			<th class="center"colspan="1" >Fecha fin</th>
			<th class="center" colspan="2">No. sesiones trabajo presencial</th>
			<th class="center"colspan="2" >No. sesiones trabajo virtua</th>
		</tr>
   	</thead>
   	<tbody>
		@foreach($data->actividad_acuerdo as $activities)
			<tr>
				<td class="left" colspan="4">
					{{ $activities->desc_actividad_acuerdo }}
				</td>
				<td class="center" colspan="2">{{ $activities->resp_comprador_actividad == true ? 'Empresario' :  'Proveedor'}}</td>
				<td class="center" colspan="1">{{ $activities->fecha_inicial_actividad_acuerdo}}</td>
				<td class="center" colspan="1">{{ $activities->fecha_final_actividad_acuerdo}}</td>
				<td class="center" colspan="2">{{ $activities->sesiones_presencial}}</td>
				<td class="center" colspan="2">{{ $activities->sesiones_virtual}}</td>
			</tr>
		@endforeach
	</tbody>
</table>
<br/>

<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th colspan="12" class="text-center">ENTREGABLES</th>
		</tr>
		<tr>
			<th colspan="6" class="left"><h4> Entregables acordados</h4></th>
			<th colspan="6" class="right"><h4> Adjuntos</h4></th>
		</tr>
	</thead>
	<tbody>
		@foreach($data->entregable_acuerdo as $deliverable)
			<tr>
				<td colspan="6" class="left">
					{{ $deliverable->descripcion_entregable }}
				</td>
				<td  colspan="6" class="right">
					<a href="{{ $deliverable->direccion_adjunto }}">{{ $deliverable->nombre_adjunto }}</a>
				</td>
			</tr>
		@endforeach
	</tbody>
</table>
<br/>

<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th colspan="12" class="text-center">ASESORES</th>
		</tr>
		<tr>
			<th Class="left" colspan="8"><h4> Nombre</h4></th>
			<th class="center" colspan="2"><h4> Cargo</h4></th>
			<th class="center" colspan="2"><h4> Datos</h4></th>
		</tr>
	</thead>
	<tbody>
		@foreach($data->asesor_acuerdo as $user_agreement)
			<tr>
				<td lass="left" colspan="8">
					{{ $user_agreement->nombre_usuario_acuerdo }}
				</td>
				<td class="center" colspan="2">
					{{ $user_agreement->cargo_usuario_acuerdo }}
				</td>
				<td class="center" colspan="2">
					{{ $user_agreement->correo_usuario_acuerdo }}
				</td>
			</tr>
		@endforeach
	</tbody>
</table>
<br/>

<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th colspan="12" class="text-center">DETALLE COMPRA</th>
		</tr>
		<tr>
			<th Class="left" colspan="6"><h4> Servicio</h4></th>
			<th class="center" colspan="3"><h4> Valor unidad</h4></th>
			<th class="right" colspan="3"><h4> Valor empresario</h4></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td class="left" colspan="6">
				{{ $data->nombre_producto }}
			</td>
			<td class="center" colspan="3">
				{{ $data->valor_total_compra }}
			</td>
			<td class="right" colspan="3">
				0
			</td>
		</tr>
		<tr>
			<td class="left" colspan="6"><strong>Total</strong></td>
			<td class="center" colspan="3">&nbsp;</td>
			<td class="right" colspan="3">$ {{ $data->valor_total_compra }}</td>
		</tr>
	</tbody>
</table>	
*/
?>
@stop