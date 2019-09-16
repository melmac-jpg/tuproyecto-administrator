<?php
/*
 * Creacion de reporte de eventos
 * Creator @Brahian Sánchez
 */
namespace App\Console\Commands\Innpulsa;
use App\Models\Core\Ciudad;
use App\Models\Core\UsuarioEvento;
use Illuminate\Console\Command;
use App\Models\Seguridad\Usuario, App\Models\Core\Evento, App\Models\Core\SesionEvento,  App\Models\Param\Institucion, App\Models\Core\RegistroConvocatoria, App\Models\Core\Estado;
use DB, Excel, Storage, SendEmail;

class ReportEvents extends Command
{
	/**
	 * The name and signature of the console command.
	 *
	 * @var string
	 */
	protected $signature = 'innpulsa:events {user}{event}';
	/**
	 * The console command description.
	 *
	 * @var string
	 */
	protected $description = 'Reporte seguimiento eventos';
	/**
	 * Create a new command instance.
	 *
	 * @return void
	 */
	public function __construct()
	{
		parent::__construct();
	}

	/**
	 * Execute the console command.
	 *
	 * @return mixed
	 */
	public function handle()
	{
		try {
			$user = Usuario::find($this->argument('user'));
			if(!$user instanceof Usuario) {
				throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
			}
			$query = UsuarioEvento::query();
			$querySesionOfEvent = SesionEvento::query();
			$query->select('usuario.nombre_usuario', 'persona.primer_apellido_persona', 'persona.segundo_apellido_persona', 'usuario.identificacion_usuario', 'usuario.correo_electronico', 'usuario.movil_usuario','tipo_identificacion.nombre_tipo_identificacion', 'ciudad.nombre_ciudad', 'usuario_evento.asistencia_evento', 'usuario_evento.codigo_evento', 'usuario_institucion.codigo_institucion', 'usuario_institucion.codigo_usuario_institucion',
				DB::raw("string_agg(asistencia_sesion.codigo_sesion_evento::text, ',') as sesiones_usuario"),
				DB::raw("string_agg(sesion_evento.numero_sesion::text, ',' ORDER BY sesion_evento.numero_sesion ASC) as num_sesiones"),
				DB::raw("string_agg(beneficio_evento.codigo_beneficio_evento::text, ',') as codigo_beneificio"),
				DB::raw("string_agg(beneficio_evento.nombre_beneficio_evento::text, ',') as nombre_beneficio")
			);
			$query->leftJoin('core.asistencia_sesion', 'usuario_evento.codigo_usuario_evento', 'asistencia_sesion.codigo_usuario_evento');
			$query->join('core.usuario_institucion', 'usuario_evento.codigo_usuario_institucion', '=', 'usuario_institucion.codigo_usuario_institucion');
			$query->leftJoin('core.sesion_evento', 'sesion_evento.codigo_sesion_evento', '=', 'asistencia_sesion.codigo_sesion_evento');
			$query->join('seguridad.usuario', 'usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario');
			$query->leftJoin('core.entrega_beneficio', 'entrega_beneficio.codigo_asistencia_sesion', '=', 'asistencia_sesion.codigo_asistencia_sesion');
			$query->leftJoin('core.lista_beneficio_evento', 'lista_beneficio_evento.codigo_lista_ben_even', '=', 'entrega_beneficio.codigo_lista_ben_even');
			$query->leftJoin('core.beneficio_evento', 'beneficio_evento.codigo_beneficio_evento', '=', 'lista_beneficio_evento.codigo_beneficio_evento');
			$query->join('core.persona', 'persona.codigo_usuario', '=', 'usuario.codigo_usuario');
			$query->join('core.tipo_identificacion', 'usuario.tipo_identificacion_usuario', '=', 'tipo_identificacion.codigo_tipo_identificacion');
			$query->join('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
			$query->where('usuario_evento.codigo_evento', '=', $this->argument('event'));
			$query->groupBy('usuario.nombre_usuario', 'persona.primer_apellido_persona', 'persona.segundo_apellido_persona', 'usuario.identificacion_usuario', 'usuario.correo_electronico', 'usuario.movil_usuario','tipo_identificacion.nombre_tipo_identificacion', 'ciudad.nombre_ciudad', 'usuario_evento.asistencia_evento', 'usuario_evento.codigo_evento', 'usuario_institucion.codigo_institucion', 'usuario_institucion.codigo_usuario_institucion');
			$data = $query->get();
			$querySesionOfEvent->select('sesion_evento.codigo_evento',
				DB::raw("sesion_evento.numero_sesion::text"),
				DB::raw("sesion_evento.codigo_sesion_evento::text"),
				DB::raw("string_agg(beneficio_evento.codigo_beneficio_evento::text, ',') as codigo_beneficio")
			);
			$querySesionOfEvent->leftJoin('core.asistencia_sesion', 'asistencia_sesion.codigo_sesion_evento', '=', 'sesion_evento.codigo_sesion_evento');
			$querySesionOfEvent->leftJoin('core.entrega_beneficio', 'entrega_beneficio.codigo_asistencia_sesion', '=', 'asistencia_sesion.codigo_asistencia_sesion');
			$querySesionOfEvent->leftJoin('core.lista_beneficio_evento', 'lista_beneficio_evento.codigo_lista_ben_even', '=', 'entrega_beneficio.codigo_lista_ben_even');
			$querySesionOfEvent->leftJoin('core.beneficio_evento', 'beneficio_evento.codigo_beneficio_evento', '=', 'lista_beneficio_evento.codigo_beneficio_evento');
			$querySesionOfEvent->where('sesion_evento.codigo_evento', '=',  $this->argument('event'));
			$querySesionOfEvent->orderBy('sesion_evento.numero_sesion', 'asc');
			$querySesionOfEvent->groupBy('sesion_evento.numero_sesion', 'sesion_evento.codigo_sesion_evento');
			$dataSessionOfEvent = $querySesionOfEvent->get();
			$filename = sprintf('%s_%s.xlsx', 'reporte_evento', date('YmdHms'));
			$filepath = sprintf('reports/%s/%s/%s', session('institution')->codigo_institucion, $user->codigo_usuario, $filename);
			$file = Excel::create($filename, function($excel) use($data, $dataSessionOfEvent) {
				$excel->sheet('Reporte evento', function($sheet)  use($data, $dataSessionOfEvent) {
					$sheet->setAllBorders('thin');
					$array = array('Nombres',
						'Apellidos',
						'Celular',
						'Correo Electronico',
						'Numero de Documento',
						'Tipo de identificacion',
						'Ciudad',
					);
					if(count($dataSessionOfEvent) >= 1) {
						$num_sesion_ev = array();
						$benefits = array();
						foreach ($dataSessionOfEvent as $valueSesionEvent) {
							array_push($array, $valueSesionEvent->numero_sesion);
							array_push($num_sesion_ev, $valueSesionEvent->numero_sesion);
							if (isset($valueSesionEvent->codigo_beneficio)) {
								array_push($array, 'Beneficios');
								array_push($benefits, $valueSesionEvent->codigo_beneficio);
							}
						}
						$sheet->rows(array(
							$array,
						));
						foreach ($data as $value) {
							$arrayData = array();
							array_push($arrayData,
								$value->nombre_usuario,
								$value->primer_apellido_persona.' '.$value->segundo_apellido_persona,
								$value->movil_usuario,
								$value->correo_electronico,
								$value->identificacion_usuario,
								$value->nombre_tipo_identificacion,
								$value->nombre_ciudad
							);
							$sesion_user = explode(',', $value->sesiones_usuario);
							if(isset($value->sesiones_usuario)) {
								$num_sesions = explode(',', $value->num_sesiones);
								$totalHeaders = count($num_sesion_ev) + count($benefits);
								$sesion_rest = $totalHeaders - count($sesion_user);
								$arrayHeadersNum = 6;
								if(count($sesion_user) <= $totalHeaders) {
									$it_sec = -1;
									for($i = 0; $i < count($sesion_user); $i++) {
										$arrayHeadersNum++;
										$arrayHeadersValue = $array[$arrayHeadersNum];
										if ($arrayHeadersValue === 'Beneficios') {
											if(isset($value->nombre_beneficio)) {
												array_push($arrayData, $value->nombre_beneficio);
											} else {
												array_push($arrayData, 'Sin beneficio asignado');
											}
										} else {
											$it_sec++;
											if ($arrayHeadersValue === $num_sesions[$it_sec]) {
												array_push($arrayData, 'Asistió');
											} else {
												array_push($arrayData, 'Sin asistencia');
											}
										}
									}
									for ($i = 0; $i < $sesion_rest; $i++) {
										$arrayHeadersNum++;
										$arrayHeadersValue = $array[$arrayHeadersNum];
										$response = '';
										for($n = 0; $n < count($sesion_user); $n++) {
											if ($arrayHeadersValue === 'Beneficios') {
												if(isset($value->nombre_beneficio)) {
													$response = $value->nombre_beneficio;
												} else {
													$response = 'Sin beneficio asignado';
												}
											} else {
												if ($arrayHeadersValue === $num_sesions[$n]) {
													$response = 'Asistió';
												} else {
													$response = 'Sin asistencia';
												}
											}
										}
										array_push($arrayData, $response);
									}
								}
							}
							$sheet->rows(array(
								$arrayData
							));
						}
					} else {
						array_push($array, 'Sesion');
						$sheet->rows(array(
							$array,
						));
						foreach ($data as $value) {
							$sheet->appendRow([
								$value->nombre_usuario,
								$value->primer_apellido_usuario_v1.' '.$value->segundo_apellido_usuario_v1,
								$value->movil_usuario,
								$value->correo_electronico,
								$value->identificacion_usuario,
								$value->nombre_tipo_identificacion,
								$value->nombre_ciudad,
								'No hay sesiones asignadas para el evento'
							]);
						}
					}
				});
			})->string('xlsx');
			// Store file to s3
			Storage::put($filepath, $file, 'public');
			// File valid
			if(!Storage::has($filepath)) {
				throw new \Exception("Error recuperando xls reporte reto evento ($filepath).");
			}
			// Get url
			$fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);
			// Send mail
			$data = [];
			$data['_template'] = 'emails.report';
			$data['_subject'] = 'Reporte evento';
			$data['_to'] = $user->correo_electronico;
			$data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
			$data['_inst'] = session('institution')->codigo_institucion;
			$data['_url'] = $fileurl;
			SendEmail::notification($data);
		} catch (\Exception $e) {
			\Log::error(sprintf('%s:%s', 'ReportEvents:Command', $e->getMessage()));
			abort(500);
		}
	}
}
