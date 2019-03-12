<?php
/*
 * Creacion de reporte de eventos
 * Creator @Brahian Sánchez
 */
namespace App\Console\Commands\Innpulsa;
use App\Models\Core\Ciudad;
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
			$query = Usuario::query();
			$querySesionOfEvent = SesionEvento::query();
			$query->select('usuario.nombre_usuario', 'usuario.primer_apellido_usuario_v1', 'usuario.segundo_apellido_usuario_v1', 'usuario.identificacion_usuario', 'usuario.correo_electronico', 'usuario.movil_usuario','tipo_identificacion.nombre_tipo_identificacion', 'ciudad.nombre_ciudad', 'usuario_evento.asistencia_evento', 'usuario_evento.codigo_evento')->distinct();
			$query->join('core.tipo_identificacion', 'usuario.tipo_identificacion_usuario', '=', 'tipo_identificacion.codigo_tipo_identificacion');
			$query->join('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
			$query->join('core.usuario_institucion', 'usuario.codigo_usuario', '=', 'usuario_institucion.codigo_usuario');
			$query->join('core.usuario_evento', 'usuario_institucion.codigo_usuario_institucion', '=', 'usuario_evento.codigo_usuario_institucion');
			$query->join('core.sesion_evento', 'usuario_evento.codigo_evento' ,'=', 'sesion_evento.codigo_evento');
			$query->where('usuario_evento.codigo_evento', '=', $this->argument('event'));
			$data = $query->get();
			$querySesionOfEvent->select('evento.codigo_evento', DB::RAW('COUNT(evento.codigo_evento)'));
			$querySesionOfEvent->join('core.evento', 'evento.codigo_evento', '=', 'sesion_evento.codigo_evento');
			$querySesionOfEvent->groupBy('evento.codigo_evento');
			$querySesionOfEvent->having(DB::RAW('COUNT(evento.codigo_evento)'), '>', 1);
			$querySesionOfEvent->having('evento.codigo_evento', '=',  $this->argument('event'));
			$dataSessionOfEvent = $querySesionOfEvent->get();
			$filename = sprintf('%s_%s.xlsx', 'reporte_evento', date('YmdHms'));
			$filepath = sprintf('reports/%s/%s/%s', Institucion::institution('innpulsa'), $user->codigo_usuario, $filename);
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
						foreach ($dataSessionOfEvent as $valueSesionEvent) {}
						for ($i = 0; $i < $valueSesionEvent->count; $i++) {
							array_push($array, 'Sesion '.($i + 1));
						}
						$sheet->rows(array(
							$array,
						));
						$sheet->setMergeColumn([ 'columns' => ['A','B','C','D','E','F','G','H','I','J',], 'rows' => [ [1,2] ] ]);
						foreach ($data as $value) {
							$array = array(
								$value->nombre_usuario,
								$value->primer_apellido_usuario_v1.' '.$value->segundo_apellido_usuario_v1,
								$value->movil_usuario,
								$value->correo_electronico,
								$value->identificacion_usuario,
								$value->nombre_tipo_identificacion,
								$value->nombre_ciudad,
							);
							if ($valueSesionEvent->count >= 1) {
								for ($i = 0; $i < $valueSesionEvent->count; $i++) {
									array_push($array, $value->asistencia_evento == 0 ? 'No asistio al evento' : 'Si asistio al evento');
								}
							}
							$sheet->rows(array(
								$array,
							));
							while (count($array)) array_pop($array);
						}
					} else {
						array_push($array, 'Sesion');
						$sheet->rows(array(
							$array,
						));
						$sheet->setMergeColumn([ 'columns' => ['A','B','C','D','E','F','G','H'], 'rows' => [ [1,2] ] ]);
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
			$data['_inst'] = Institucion::institution('innpulsa');
			$data['_url'] = $fileurl;
			SendEmail::notification($data);
		} catch (\Exception $e) {
			\Log::error(sprintf('%s:%s', 'ReportReto3:Command', $e->getMessage()));
			abort(500);
		}
	}
}
