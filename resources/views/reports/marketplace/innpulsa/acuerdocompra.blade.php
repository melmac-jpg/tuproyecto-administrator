@extends('reports.layout', ['title' => $title, 'type' => 'PDF'])
@section('content')
<table class="rtable" border="0" cellspacing="0" cellpadding="0">
    <tbody>        
        <tr>
            <th class="center titleespecial">ANEXO Nº xxxx. DEL CONTRATO DE ASESORÍA No. XXXXX SUSCRITO ENTRE BANCOLDEX EL BANCO DE COMERCIO EXTERIOR DE COLOMBIA S.A. – BANCÓLDEX, QUIEN ACTÚA COMO ADMINISTRADOR DE LA UNIDAD DE GESTIÓN DE CRECIMIENTO EMPRESARIAL (EN ADELANTE LA UNIDAD) Y XXXXXXXXX (EN ADELANTE EL ASESOR)</th>
        </tr>        
    </tbody>
</table>
<br>
<h3 class="justify">EL EMPRESARIO: </h3>
<table class="rtable" border="1" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th colspan="2">Nombre o razón social: {{ $data->nombre_comprador }}</th>
		</tr>		
   	</thead>
   	<tbody>		
		<tr>			
			<td>Cédula de ciudadanía o NIT:</td>
			<td>Matrícula mercantil:</td>			
		</tr>	
		<tr>
			<td colspan="2">Domicilio:</td>
		</tr>
		<tr>
			<td>Representante legal suplente:</td>
			<td>Cédula de Ciudadanía:</td>
		</tr>
		<tr>
			<td colspan="2">Domicilio:</td>
		</tr>
	</tbody>
</table>
<br>
<h3 class="justify">EL ASESOR: </h3>
<table class="rtable" border="1" cellspacing="0" cellpadding="0">
	<thead>
		<tr>
			<th colspan="2">Nombre o razón social: {{ $data->nombre_vendedor }}</th>
		</tr>		
   	</thead>
   	<tbody>		
		<tr>			
			<td>Cédula de ciudadanía o NIT:</td>
			<td>Matrícula mercantil:</td>			
		</tr>	
		<tr>
			<td colspan="2">Domicilio:</td>
		</tr>
		<tr>
			<td>Representante legal suplente:</td>
			<td>Cédula de Ciudadanía:</td>
		</tr>
		<tr>
			<td colspan="2">Domicilio:</td>
		</tr>
	</tbody>
</table>
<br>
<ol>
	<li class="justify">OBJETIVO DEL ACUERDO DE NEGOCIACIÓN: identificar y consignar las características y particularidades del servicio a ofrecer por parte del ASESOR al EMPRESARIO beneficiario del voucher o bono empresarial otorgado por la UNIDAD, una vez surtido el proceso de negociación correspondiente, así como las obligaciones de las partes durante la prestación del servicio.</li>
	<li class="justify">NOMBRE DEL SERVICIO HABILITADO POR LA UNIDAD: (Indicar el nombre del servicio habilitado por parte de la UNIDAD y a prestar por el ASESOR)</li>
	<li class="justify">DESCRIPCIÓN Y ALCANCE DEL SERVICIO A OFRECER: Conforme al proceso de negociación surtido a continuación se consignan las particularidades del servicio correspondiente: (Indicar alcance, actividades, responsables, sesiones de trabajo, fecha de inicio, fecha de terminación, entregables, resultados,).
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
	</li>
	<li class="justify">PLAZO: La prestación del servicio tendrá un plazo de hasta xxxxx meses, contados a partir de la fecha de firma del presente documento.</li>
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
		<p class="justify">PARÁGRAFO: El riesgo cambiario deberá ser asumido por EL EMPRESARIO, en el caso en el que la tarifa del servicio esté expresada en una moneda distinta a pesos colombianos y esta variación signifique un aumento en la tarifa del mismo.</p>		
	</li>
	<li class="justify">FORMA DE PAGO DEL SERVICIO A OFRECER: El servicio prestado por el ASESOR al EMPRESARIO será pagado por EL EMPRESARIO Y LA UNIDAD así:
		<ul>
			<li class="justify">Un primer pago a cargo del EMPRESARIO, en el evento que el servicio prestado supere el monto del voucher o bono contra entrega y recibo a satisfacción de los siguientes entregables:
			<br>
			(Indicar los entregables correspondientes al primer pago conforme a entregables y acordada en el numeral 3 del presente documento).</li>
			<li class="justify">Un segundo y único pago a cargo de la UNIDAD contra la aprobación del presente Acuerdo por parte del Supervisor designado para el efecto por LA UNIDAD, entrega y recibo a satisfacción del servicio correspondiente por parte del EMPRESARIO, la acreditación del pago inicial por parte de EL EMPRESARIO y una vez presentados los siguientes documentos:
				<ul>
					<li class="justify">Informe que evidencie la prestación del servicio conforme a lo consignado en el presente documento. El informe debe incluir como mínimo la ejecución de las actividades correspondientes al servicio prestado y resultados alcanzados, información sobre el desempeño, disposición y compromiso de la empresa que recibe el servicio y las lecciones aprendidas, conclusiones y recomendaciones con sus respectivos soportes (listados de asistencia, evidencias fotográficas, entre otros).</li>
					<li class="justify">Documento que presente la evaluación del servicio realizada por parte del EMPRESARIO, conforme al formato establecido previamente por la UNIDAD en el cual se manifieste  expresamente por EL EMPRESARIO el recibo a satisfacción de los servicios.</li>
					<li class="justify">Factura emitida en legal forma conforme a la política de pagos establecida por  LA UNIDAD previamente informada al ASESOR, en la cual se discrimine por EMPRESARIO atendido los servicios prestados y el precio de los mismos. El pago de las facturas presentadas deberá ser aprobado de manera previa por el supervisor del contrato.</li>
				</ul>
				<p class="justify">PARÁGRAFO: En caso de que el valor del servicio negociado entre el EMPRESARIO y EL ASESOR sea cubierto en su totalidad con el valor de la Llave de Acceso otorgada por la UNIDAD al EMPRESARIO, el cual incluye el IVA, el pago al ASESOR se realizará en único pago a cargo de la UNIDAD contra entrega y recibo a satisfacción de los documentos anteriormente nombrados.</p>
				<p class="justify">El desembolso de los recursos por parte de LA UNIDAD se hará contra la prestación de la totalidad de los servicios al EMPRESARIO, por lo tanto no habrán pagos parciales.</p>
				<p class="justify">Si EL EMPRESARIO no  acepta satisfactoriamente los servicios prestados por EL ASESOR, la UNIDAD no hará ningún pago a favor del ASESOR.</p>
			</li>
		</ul>
	</li>
	<li class="justify">LUGAR DE PRESTACIÓN DEL SERVICIO: La prestación del servicio se realizará en el siguiente domicilio xxxxxxxxxxxx (Indicar la modalidad de prestación del servicio en caso de no ser presencial).</li>
	<li class="justify">OBLIGACIONES DEL ASESOR:
		<ol>
			<li class="justify">Prestar el/los servicio (s) habilitados por LA UNIDAD conforme al alcance, actividades, número de sesiones de trabajo, entregable, resultados y condiciones pactadas y consignadas en el presente documento, el cual forma parte integral del contrato No.xxxx.</li>
			<li class="justify">Transferir conocimientos y herramientas al EMPRESARIO conforme a los servicios prestados.</li>
			<li class="justify">Identificar e informar a la UNIDAD, las falencias y oportunidades empresariales que permitan el crecimiento de la empresa atendida.</li>
			<li class="justify">Llevar un control de asistencia de las sesiones de trabajo realizadas con el empresario de acuerdo a las condiciones pactadas y consignadas en el documento denominado “Acuerdo de negociación”.</li>
			<li class="justify">Socializar con LA UNIDAD y EL EMPRESARIO las herramientas e instrumentos requeridos para la prestación del servicio conforme a las condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Documentar adecuadamente cada una de las actividades realizadas que servirán como insumo para la construcción y presentación de los entregables correspondientes a LA UNIDAD y al EMPRESARIO.</li>
			<li class="justify">Presentar a la UNIDAD la evaluación del servicio realizada parte del EMPRESARIO.</li>
			<li class="justify">Informar a LA UNIDAD el desempeño, disposición y compromiso de la empresa que recibe el servicio.</li>
		</ol>
	</li>
	<li class="justify">OBLIGACIONES EMPRESARIO:
		<ol>
			<li class="justify">Recibir el/los servicio (s) habilitados por LA UNIDAD conforme al alcance, actividades, número de sesiones de trabajo, entregable, resultados y condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Recibir y aplicar los conocimientos y herramientas transferidos por EL ASESOR conforme a los servicios prestados y consignados en el presente documento.</li>
			<li class="justify">Firmar el control de asistencia de las sesiones de trabajo realizadas con el ASESOR de acuerdo a las condiciones pactadas y consignadas en el presente documento.</li>
			<li class="justify">Presentar a la UNIDAD la evaluación del servicio prestado por EL ASESOR.</li>
			<li class="justify">Informar a LA UNIDAD el desempeño, disposición y compromiso del ASESOR prestador del servicio.</li>
			<li class="justify">Reconocer y pagar a EL ASESOR la remuneración que le corresponda conforme a la diferencia entre el valor total del servicio seleccionado y el valor del voucher otorgado por la UNIDAD, de acuerdo con lo establecido en el presente acuerdo de negociación, previamente validado por la UNIDAD.</li>
			<li class="justify">Asumir por su cuenta y riesgo los gastos no especificados y/o no cubiertos  por LA UNIDAD.</li>
			<li class="justify">Autorizar expresa e irrevocablemente a iNNpulsa Colombia para reproducir, distribuir, comunicar públicamente en cualquier forma y por cualquier medio la socialización sobre su experiencia en el modelo de intervención de LA UNIDAD y para el cual recibió el voucher o bono empresarial.</li>
		</ol>
	</li>
	<li class="justify">PROPIEDAD INTELECTUAL: (indicar las condiciones de esta cláusula)</li>
	<li class="justify">SEGUIMIENTO DEL ACUERDO DE NEGOCIACIÓN: El seguimiento al presente acuerdo será realizado por parte de la UNIDAD, en desarrollo del cual el Supervisor designado cumplirá las siguientes funciones: (i) verificar las actividades ejecutadas por EL ASESOR a través de los entregables presentados por éste. (ii) celebrar reuniones mensuales con EL ASESOR con el fin de revisar los avances y cumplimientos de las condiciones del servicio prestado y de manera aleatoria, presenciar algunas de las sesiones de asesoría para realizar seguimiento a la prestación del servicio, (iii) seguimiento a la evaluación del servicio realizada por parte del EMPRESARIO con base en el formato de evaluación diligenciado por este, (iv) hacer seguimiento a la capacidad operativa del ASESOR teniendo en cuenta los empresarios atendidos y los servicios prestados, (v) controlar que la tarifa del servicio acordada con EL EMPRESARIO, en lo  que respecta a los servicios que se van a pagar con recursos de LA UNIDAD, no supere la tarifa ofrecida por EL ASESOR en la ficha de servicio, (vi) Para los eventos que aplique, controlar que el monto de los acuerdos de negociación celebrados por EL ASESOR se encuentre dentro de los límites establecidos por el órgano social respectivo y (vii) Las demás actividades de seguimiento que considere el Supervisor de acuerdo con las características del servicio prestado.
	<br>
	La supervisión que adelante LA UNIDAD, se hará sin perjuicio del seguimiento y supervisión que del presente acuerdo efectúe EL EMPRESARIO.</li>
	<li class="justify">SOLUCIÓN DE CONFLICTOS: (indicar las condiciones de esta cláusula)</li>
</ol>
<p class="justify">Para constancia de su celebración se firma este instrumento, en dos (2) ejemplares, en la ciudad de ______________________, a los ________________________________</p>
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