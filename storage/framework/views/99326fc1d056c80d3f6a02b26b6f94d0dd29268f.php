<?php $__env->startSection('content'); ?>
	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
	    <tbody>
	        <tr>
	            <th class="center titleespecial">ANEXO DEL CONTRATO DE ASESORÍA No. <?php echo e($data->numero_contrato); ?> CELEBRADO ENTRE EL BANCO DE COMERCIO EXTERIOR DE COLOMBIA S.A. – BANCOLDEX - VOCERO DEL FIDEICOMISO UNIDAD DE GESTIÓN DE CRECIMIENTO EMPRESARIAL Y <?php echo e(strtoupper($data->nombre_proveedor)); ?> (EN ADELANTE EL ASESOR), CEDIDO A LA FIDUCIARIA COLOMBIANA DE COMERCIO EXTERIOR S.A. FIDUCOLDEX - EN CALIDAD DE CONTRATANTE</th>
	        </tr>
	    </tbody>
	</table>
	<br>
	<p class="justify">Los suscritos,
		<?php if( $data->codigo_clase_emprendimiento ==  App\Models\Core\ClaseEmprendimiento::getClass('enterprise')): ?>
			<?php echo e(strtoupper($data->nombre_representante_legal_comprador)); ?> <?php echo e(strtoupper($data->apellido_representante_legal_comprador)); ?>, identificado con <?php echo e($data->tipo_identificacion_comprador); ?> número <?php echo e($data->identificador_representante_legal_comprador); ?> expedida en <?php echo e($data->ciudad_id_representante_legal_comprador); ?> actuando en calidad de Representante Legal de <?php echo e(strtoupper($data->comprador)); ?>, con NIT. <?php echo e($data->nit_comprador); ?>,
		<?php else: ?>
			<?php echo e(strtoupper($data->nombre_representante_legal_comprador)); ?> <?php echo e(strtoupper($data->apellido_representante_legal_comprador)); ?>, identificado con <?php echo e($data->tipo_identificacion_comprador); ?> número <?php echo e($data->identificador_representante_legal_comprador); ?> expedida en <?php echo e(strtoupper($data->ciudad_id_representante_legal_comprador)); ?>,
		<?php endif; ?>
		quien en adelante se denominará LA EMPRESA y <?php echo e(strtoupper(trim($data->nombre_representante_legal_proveedor))); ?>, identificado con
		<?php if($data->internacional_proveedor): ?>
			<?php echo e($data->tipo_identificacion_vendedor); ?> número <?php echo e(trim($data->identificacion_representate_legal_proveedor)); ?>, en representación de <?php echo e(strtoupper($data->nombre_proveedor)); ?>

		<?php else: ?>
			<?php echo e($data->tipo_identificacion_vendedor); ?> número <?php echo e($data->identificacion_representate_legal_proveedor); ?> expedida en <?php echo e($data->seller_city); ?>,
			<?php if($data->tipo_usuario_proveedor == App\Models\Seguridad\Usuario::typeUser('entity')): ?>
				actuando en calidad de Representante Legal de <?php echo e(strtoupper($data->nombre_proveedor)); ?> con NIT <?php echo e($data->nit_proveedor); ?>,
			<?php endif; ?>
		<?php endif; ?>
		quien en adelante se denominará EL ASESOR, hemos acordado celebrar el presente Acuerdo de Negociación el cual se rige por las siguientes cláusulas:</p>
	<ol>
		<li class="justify">OBJETIVO DEL ACUERDO DE NEGOCIACIÓN: identificar y consignar las características y particularidades del servicio a ofrecer por parte del ASESOR al EMPRESARIO beneficiario de la llave de acceso otorgada por iNNpulsa Colombia, una vez surtido el proceso de negociación correspondiente, así como las obligaciones de las partes durante la prestación del servicio.</li>
		<li class="justify">NOMBRE DEL SERVICIO HABILITADO POR INNPULSA COLOMBIA: <?php echo e(trim($data->nombre_categoria_producto)); ?> - <?php echo e(trim($data->nombre_producto)); ?>.</li>
		<li class="justify">DESCRIPCIÓN Y ALCANCE DEL SERVICIO A OFRECER: Conforme al proceso de negociación surtido a continuación se consignan las particularidades del servicio correspondiente:
			<br>
			<br>
			<table class="rtable" border="0" cellspacing="0" cellpadding="0">
				<thead>
					<tr>
						<th class="text-center" colspan="4">ALCANCE DEL SERVICIO</th>
						<th colspan="4"><?php echo e($data->alcance_acuerdo_compra); ?></th>
					</tr>
					<tr>
						<th colspan="8">Actividades a cargo del Asesor/Proveedor de Servicios Especializados</th>
					</tr>
					<tr>
						<th class="left"><h4> Actividades a desarrollar</h4></th>
						<th class="center">Responsable</th>
						<th class="center">No. de sesiones de trabajo presenciales </th>
						<th class="center">No. horas por sesión presencial </th>
						<th class="center">No. de sesiones de trabajo virtuales </th>
						<th class="center">No. horas por sesión virtual </th>
						<th class="center">Fecha estimada de inicio</th>
						<th class="center">Fecha estimada de terminación</th>
					</tr>
				</thead>
				<tbody>
					<?php $__currentLoopData = $data->actividad_acuerdo; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $activities): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
					<tr>
						<td class="left"><?php echo e($activities->desc_actividad_acuerdo); ?></td>
						<td class="center"><?php echo e($activities->resp_comprador_actividad == true ? 'Empresario' :  'Proveedor'); ?></td>
						<td class="center"><?php echo e($activities->sesiones_presencial); ?></td>
						<td class="center"><?php echo e($activities->sesiones_presencial_horas); ?></td>
						<td class="center"><?php echo e($activities->sesiones_virtual); ?></td>
						<td class="center"><?php echo e($activities->sesiones_virtual_horas); ?></td>
						<td class="right"><?php echo e($activities->fecha_inicial_actividad_acuerdo); ?></td>
						<td class="right"><?php echo e($activities->fecha_final_actividad_acuerdo); ?></td>
					</tr>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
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
					<?php $__currentLoopData = $data->entregable_acuerdo; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $deliverable): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
					<tr>
						<td class="left"><?php echo e($deliverable->descripcion_entregable); ?></td>
					</tr>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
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
						<td class="left"><?php echo e($data->resultados_acuerdo_compra); ?></td>
					</tr>
				</tbody>
			</table>

		</li>
		<li class="justify">PLAZO: La prestación del servicio tendrá un plazo de hasta <?php echo e($data->plazo); ?> meses, contados a partir de la fecha de firma del presente documento. Plazo que en ningún caso podrá superar el término del contrato suscrito entre INNPULSA COLOMBIA y el Asesor. En caso de que el plazo del acuerdo supere la duración del contrato suscrito entre INNPULSA COLOMBIA y el ASESOR, el ASESOR deberá informar y solicitar la ampliación del contrato a INNPULSA COLOMBIA, quien deberá evaluar y responder formalmente dicha solicitud.
			<br><br>
			Este plazo podrá ser prorrogado por las partes con anterioridad al vencimiento del servicio, mediante comunicación formal firmada por EL ASESOR y EL EMPRESARIO, dirigida a INNPULSA COLOMBIA, quien deberá  dar la aprobación correspondiente.
		</li>
		<li class="justify">EQUIPO DE TRABAJO: Para la prestación del servicio las partes disponen del siguiente equipo de trabajo:
			<br>
			<br>
			<table class="rtable" border="0" cellspacing="0" cellpadding="0">
				<thead>
					<tr>
						<th colspan="3" class="text-center">Equipo de trabajo del asesor</th>
					</tr>
					<tr>
						<th Class="left">Nombre</th>
						<th class="center">Cargo</th>
						<th class="center">Datos de Contacto</th>
					</tr>
				</thead>
				<tbody>
					<?php $__currentLoopData = $data->asesor_acuerdo; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $user_agreement): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
						<tr>
							<td lass="left"><?php echo e($user_agreement->nombre_usuario_acuerdo); ?></td>
							<td class="center"><?php echo e($user_agreement->cargo_usuario_acuerdo); ?></td>
							<td class="center"><?php echo e($user_agreement->correo_usuario_acuerdo); ?></td>
						</tr>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
				</tbody>
			</table>
			<br>
			<table class="rtable" border="0" cellspacing="0" cellpadding="0">
				<thead>
					<tr>
						<th colspan="3" class="text-center">Equipo de trabajo del empresario</th>
					</tr>
					<tr>
						<th Class="left">Nombre</th>
						<th class="center">Cargo</th>
						<th class="center">Datos de Contacto</th>
					</tr>
				</thead>
				<tbody>
					<?php $__currentLoopData = $data->empresario_acuerdo; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $businessman_agreement): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
						<tr>
							<td lass="left"><?php echo e($businessman_agreement->nombre_usuario_empresario); ?></td>
							<td class="center"><?php echo e($businessman_agreement->cargo_usuario_empresario); ?></td>
							<td class="center"><?php echo e($businessman_agreement->correo_usuario_empresario); ?></td>
						</tr>
					<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
				</tbody>
			</table>
			<br>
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
						<td class="left"><?php echo e($data->nombre_producto); ?></td>
						<td class="right"><?php echo e($data->valor_total_compra); ?></td>
						<td class="center">COP</td>
						<td class="right">$ <?php echo e($data->valor_total_compra); ?></td>
						<td class="right">$ 0</td>
					</tr>
					<tr>
						<td class="left"><strong>Total</strong></td>
						<td class="right">&nbsp;</td>
						<td class="center">&nbsp;</td>
						<td class="right">$ <?php echo e($data->valor_total_compra); ?></td>
						<td class="right">$ 0</td>
					</tr>
				</tbody>
			</table>
			<p class="justify">PARÁGRAFO 1: Los valores acordados por los servicios establecidos en el presente acuerdo incluyen los impuestos y retenciones correspondientes según la ley.</p>
			<p class="justify">PARÁGRAFO 2: Los valores acordados por los servicios establecidos en el presente anexo no podrán superar en ningún caso las tarifas establecidas por servicio en el contrato suscrito entre el asesor e INNPULSA COLOMBIA.</p>
		</li>
		<li class="justify">FORMA DE PAGO DEL SERVICIO A OFRECER: El servicio prestado por el ASESOR será pagado por INNPULSA COLOMBIA así:
			<ul>
				<li class="justify"> Un  único pago a cargo de INNPULSA COLOMBIA contra la aprobación del presente Acuerdo por parte del Supervisor designado para el efecto por INNPULSA COLOMBIA, entrega y recibo a satisfacción del servicio correspondiente por parte del EMPRESARIO y una vez presentados los siguientes documentos:
					<ul>
						<li class="justify">Informe que evidencie la prestación del servicio conforme a lo consignado en el presente documento. El informe debe incluir como mínimo la ejecución de las actividades correspondientes al servicio prestado y resultados alcanzados, información sobre el desempeño, disposición y compromiso de la empresa que recibe el servicio y las lecciones aprendidas, conclusiones y recomendaciones con sus respectivos soportes (listados de asistencia, evidencias fotográficas, entre otros).
							<br>
							<br>
							<ol>
								<?php $__currentLoopData = $data->entregable_acuerdo; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $deliverable): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
									<li><?php echo e($deliverable->descripcion_entregable); ?></li>
								<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
							</ol>
							<br>
						</li>
						<li class="justify">Documento que presente la evaluación del servicio realizada por parte del EMPRESARIO, conforme al formato establecido previamente por INNPULSA COLOMBIA en el cual se manifieste expresamente por EL EMPRESARIO el recibo a satisfacción de los servicios.</li>
						<li class="justify">Factura emitida en legal forma conforme a la política de pagos establecida por INNPULSA COLOMBIA previamente informada al ASESOR, en la cual se discrimine por EMPRESARIO atendido los servicios prestados y el precio de los mismos. El pago de las facturas presentadas deberá ser aprobado de manera previa por el supervisor del contrato.</li>
					</ul>
					<p class="justify">PARÁGRAFO: En caso de que el valor del servicio negociado entre el EMPRESARIO y EL ASESOR sea cubierto en su totalidad con el valor de la Llave de Acceso otorgada por INNPULSA COLOMBIA al EMPRESARIO, el cual incluye los impouestos y retenciones correspondientes, el pago al ASESOR se realizará en único pago a cargo de INNPULSA COLOMBIA contra entrega y recibo a satisfacción de los documentos anteriormente nombrados.</p>
					<p class="justify">El desembolso de los recursos por parte de INNPULSA COLOMBIA se hará contra la prestación de la totalidad de los servicios al EMPRESARIO, por lo tanto, no habrá pagos parciales.</p>
					<p class="justify">Si EL EMPRESARIO no acepta satisfactoriamente la totalidad de los servicios prestados por EL ASESOR, INNPULSA COLOMBIA no hará ningún pago a favor del ASESOR.</p>
					<br>
				</li>
			</ul>
		</li>
		<li class="justify">LUGAR DE PRESTACIÓN DEL SERVICIO: La prestación del servicio se realizará
			<?php if( $data->modalidad_prestacion_servicio == App\Models\Core\Producto::getModality('presencial') ): ?>
				presencial en el domicilio que las partes acuerden.
			<?php endif; ?>
			<?php if( $data->modalidad_prestacion_servicio == App\Models\Core\Producto::getModality('blended') ): ?>
				presencial en el domicilio que las partes acuerden, y de forma virtual por el medio que las partes acuerden.
			<?php endif; ?>
			<?php if( $data->modalidad_prestacion_servicio == App\Models\Core\Producto::getModality('virtual') ): ?>
				de forma virtual por el medio que las partes acuerden.
			<?php endif; ?>
		</li>
		<li class="justify">OBLIGACIONES DEL ASESOR:
			<ol>
				<li class="justify">Prestar el/los servicio (s) habilitados por INNPULSA COLOMBIA conforme al alcance, actividades, número de sesiones de trabajo, entregable, resultados y condiciones pactadas y consignadas en el presente documento, el cual forma parte integral del contrato suscrito entre INNPULSA COLOMBIA y el asesor.</li>
				<li class="justify">Transferir conocimientos y herramientas al EMPRESARIO conforme a los servicios prestados.</li>
				<li class="justify">Identificar e informar a INNPULSA COLOMBIA, las falencias y oportunidades empresariales que permitan el crecimiento de la empresa atendida.</li>
				<li class="justify">Llevar un control de asistencia de las sesiones de trabajo realizadas con el empresario de acuerdo a las condiciones pactadas y consignadas en el presente documento.</li>
				<li class="justify">Socializar con INNPULSA COLOMBIA y EL EMPRESARIO las herramientas e instrumentos requeridos para la prestación del servicio conforme a las condiciones pactadas y consignadas en el presente documento.</li>
				<li class="justify">Documentar adecuadamente cada una de las actividades realizadas que servirán como insumo para la construcción y presentación de los entregables correspondientes a INNPULSA COLOMBIA y al EMPRESARIO.</li>
				<li class="justify">Informar a INNPULSA COLOMBIA el desempeño, disposición y compromiso de la empresa que recibe el servicio.</li>
				<li class="justify">Cumplir con la presentación de los entregables definidos en el acuerdo de negociación.</li>
				<li class="justify">Suministrar al supervisor del contrato del cual se deriva el presente acuerdo, toda la información que éste requiera y sea pertinente sobre el desarrollo de los servicios, y en general todos los requerimientos que el mismo formule y que se relacionen directamente con la prestación del servicio.</li>
				<li class="justify">En caso de que el plazo del acuerdo supere la duración del contrato suscrito entre INNPULSA COLOMBIA y el ASESOR, el ASESOR deberá informar y solicitar la ampliación del contrato a INNPULSA COLOMBIA, quien deberá evaluar y responder formalmente dicha solicitud.</li>
				<li class="justify">El asesor no podrá ceder total ni parcialmente la prestación de los servicios a persona natural o jurídica alguna, sin autorización previa por parte de INNPULSA COLOMBIA.</li>
				<li class="justify">El equipo de trabajo por parte del asesor debe ser el habilitado previamente por INNPULSA COLOMBIA. En caso de ser un asesor diferente al habilitado, el asesor debe enviar una comunicación formal a INNPULSA COLOMBIA, solicitando la inclusión o cambio en el equipo de trabajo, anexando con ello la hoja de vida y soportes correspondientes. INNPULSA COLOMBIA debe hacer la evaluación a partir del perfil y experiencia del asesor en la prestación del servicio y emitir una comunicación formal autorizando o rechazando la solicitud correspondiente.</li>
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
		<li class="justify">SEGUIMIENTO DEL ACUERDO DE NEGOCIACIÓN: El seguimiento al presente acuerdo será realizado por parte de INNPULSA COLOMBIA, en desarrollo del cual el Supervisor designado cumplirá las siguientes funciones: (i) verificar las actividades ejecutadas por EL ASESOR a través de los entregables presentados por éste. (ii) celebrar reuniones  con EL ASESOR con el fin de revisar los avances y cumplimientos de las condiciones del servicio prestado y de manera aleatoria, presenciar algunas de las sesiones de asesoría para realizar seguimiento a la prestación del servicio, (iii) seguimiento a la evaluación del servicio realizada por parte del EMPRESARIO con base en el formato de evaluación diligenciado por este, (iv) hacer seguimiento a la capacidad operativa del ASESOR teniendo en cuenta los empresarios atendidos y los servicios prestados, (v) controlar que la tarifa del servicio acordada con EL EMPRESARIO, en lo  que respecta a los servicios que se van a pagar con recursos de INNPULSA COLOMBIA, no supere la tarifa ofrecida por EL ASESOR en la ficha de servicio, (vi) Para los eventos que aplique, controlar que el monto de los acuerdos de negociación celebrados por EL ASESOR se encuentre dentro de los límites establecidos por el órgano social respectivo y (vii) Las demás actividades de seguimiento que considere el Supervisor de acuerdo con las características del servicio prestado.
		<br>
			PARAGRÁFO 1: iNNpulsa Colombia podrá terminar de manera unilateral la validez del presente  Acuerdo de negociación, sin lugar a reconocimiento de indemnizaciones por parte de LA UNIDAD  al EMPRESARIO o al ASESOR en caso de encontrar irregularidades en el proceso de negociación, ejecución o finalización del mismo.

			La supervisión que adelante INNPULSA COLOMBIA, se hará sin perjuicio del seguimiento y supervisión que del presente acuerdo efectúe EL EMPRESARIO.</li>
		<li>SOLUCIÓN DE CONFLICTOS: Las partes acuerdan que en caso de suscitarse diferencias en relación con la ejecución o interpretación del presente acuerdo, las mismas convienen en prever todos los medios para resolver amistosamente, sin litigios, cualquier controversia. En caso de no llegar a un acuerdo, las partes acudirán ante la Jurisdicción Ordinaria para que resuelva la controversia existente.</li>
	</ol>
	<br>
	<p class="justify">Para constancia de su celebración se aprueba este instrumento por las partes el:</p>
	<br>
	<table class="rtable" border="0" cellspacing="0" cellpadding="0">
		<thead>
			<tr>
				<td class="center">ASESOR</td>
				<td class="center">EMPRESARIO</td>
			</tr>
			<tr>
				<td class="center"><?php echo e(strtoupper(trim($data->nombre_representante_legal_proveedor))); ?></td>
				<td class="center"><?php echo e(strtoupper($data->nombre_representante_legal_comprador)); ?> <?php echo e(strtoupper($data->apellido_representante_legal_comprador)); ?></td>
			</tr>
			<tr>
				<td class="center">REPRESENTANTE LEGAL</td>
				<td class="center">REPRESENTANTE LEGAL</td>
			</tr>
			<tr>
				<td class="center"><?php echo e($data->fecha_aprobacion_asesor_acuerdo_compra); ?></td>
				<td class="center"><?php echo e($data->fecha_acuerdo_aceptacion_compra); ?></td>
			</tr>
		</thead>
		<tbody>

		</tbody>
	</table>
	<br><br><br>
	<p class="text-left">
		Revisado por: <?php echo e($data->nombre_funcionario); ?> el <?php echo e($data->fecha_acuerdo_aprobacion_compra); ?>

	</p>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('reports.layout', ['title' => $title, 'type' => 'PDF'], array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>