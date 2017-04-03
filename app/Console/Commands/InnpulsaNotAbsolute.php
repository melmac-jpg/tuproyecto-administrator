<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

use Illuminate\Support\Collection as Collection;

use Custom\Innpulsa;

use Mail, DB, Excel;

use App\Models\Core\RegistroConvocatoria, App\Models\Core\Estado;

class InnpulsaNotAbsolute extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'innpulsa:notabsolute';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Listo de emprendimientos no absolutos reto 1 alde innpulsa';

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
    	// Generacion xls
        $this->comment("Generando xls no absolutos.");

        $query = RegistroConvocatoria::query();
        $query->select('numero_registro_convocatoria', 'uo.correo_electronico', 'ue.nombre_usuario', 'puntaje_total_encuesta', DB::raw('COALESCE(rango_inferior_eval_fase, rango_inferior_evaluacion) AS rango_evaluacion'));

		$query->join('core.registro_fase_usuario', function($join){
			$join->on('registro_convocatoria.codigo_registro_convocatoria', '=', 'registro_fase_usuario.codigo_registro_convocatoria')
				->where('registro_fase_usuario.codigo_fase', '=', 134);
		});
		$query->join('core.usuario_encuesta', function($join){
			$join->on('registro_fase_usuario.codigo_usuario', '=', 'usuario_encuesta.codigo_usuario')
			  ->where('usuario_encuesta.codigo_encuesta', '=', 49);
		});
		$query->join('seguridad.usuario as ue', 'registro_fase_usuario.codigo_usuario', '=', 'ue.codigo_usuario');
		$query->join('core.entidad', 'ue.codigo_usuario', '=', 'entidad.codigo_usuario');
		$query->join('seguridad.usuario as uo', 'entidad.seg_codigo_usuario', '=', 'uo.codigo_usuario');
		$query->join('core.fase', 'registro_fase_usuario.codigo_fase', '=', 'fase.codigo_fase');

		$query->whereRaw('puntaje_total_encuesta <= COALESCE(rango_inferior_eval_fase, rango_inferior_evaluacion)');
		$query->where('registro_fase_usuario.codigo_estado', '!=', Estado::getState('inactive'));
		$query->where('registro_convocatoria.codigo_convocatoria', '=', 113);
		$query->orderBy('fecha_registro_convocatoria','asc');
		$query->orderBy('hora_registro_convocatoria','asc');
		$data = $query->get();

		Excel::create('no_absolutos', function($excel) use($data) {

			$excel->sheet('No absolutos automaticos', function($sheet) use($data) {
				$sheet->loadView('reports.crontab.innpulsa.noabsolutos', compact('data'));
			});

		})->store('xlsx');

		// Correo electronico
        $this->comment("Enviando correo electrónico.");

        Mail::raw('No absolutos automaticos - ALDEA de iNNpulsa Colombia', function($message) {
 			$message->from('info@innpulsacolombia.com', 'ALDEA de iNNpulsa Colombia');
 			$message->subject(sprintf("No absolutos automaticos a %s", date('Y-m-d')));
        	$message->to('wilson.calvo@innpulsacolombia.com');
        	$message->bcc(['diego.gomez@tuproyecto.com', 'catalinam@tuproyecto.com', 'desarrollo@tuproyecto.com']);

			$message->attach(storage_path('exports/no_absolutos.xlsx'));
		});

        $this->info("Finalizado Ok.");
    }
}
