<?php

namespace App\Console\Commands\Innpulsa;

use Illuminate\Console\Command;

use App\Models\Param\Institucion, App\Models\Seguridad\Usuario, App\Models\Core\RegistroFaseUsuario, App\Models\Core\Estado;

use Custom\Innpulsa;

use Log, Storage, Excel, DB, SendEmail;

class ReportReto4 extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'innpulsa:reto4 {user}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Reporte emprendimientos reto 4 Aldea iNNpulsa';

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

            // Valid user
            $user = Usuario::find($this->argument('user'));
            if(!$user instanceof Usuario) {
                throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
            }

            // Prepare data
            $query = RegistroFaseUsuario::query();

            $query->select('ue.nombre_usuario as nombre_proyecto,
                            ue.identificacion_usuario as nit,
                            uo.movil_usuario as celular,
                            uo.nombre_usuario,
                            uo.tipo_identificacion_usuario,
                            uo.identificacion_usuario,
                            persona.primer_apellido_persona,
                            persona.segundo_apellido_persona');
            $query->join('core.registro_convocatoria', 'registro_fase_usuario.codigo_registro_convocatoria', '=', 'registro_convocatoria.codigo_registro_convocatoria');
            $query->join('seguridad.usuario as ue', 'registro_convocatoria.codigo_usuario', '=', 'ue.codigo_usuario');
            $query->join('core.entidad', 'ue.codigo_usuario', '=', 'entidad.codigo_usuario');
            $query->join('seguridad.usuario as uo', 'entidad.seg_codigo_usuario', '=', 'uo.codigo_usuario');
            $query->join('core.persona', 'uo.codigo_usuario', '=', 'persona.codigo_usuario');
            $query->where('registro_convocatoria.codigo_convocatoria', '=', Innpulsa::$challenge_reto1);
            $query->where('registro_fase_usuario.codigo_fase', '=', Innpulsa::$stage_challenge_4);
            $query->where('registro_fase_usuario.codigo_fase', '=', Innpulsa::$stage_challenge_4);
            $query->where('core.registro_fase_usuario.codigo_estado','=',Estado::getState('active'));
            $data = $query->get();
 
            // Prepare file
            $filename = sprintf('%s_%s.xlsx', 'reporte_reto4', date('YmdHms'));
            $filepath = sprintf('reports/%s/%s/%s', Institucion::institution('innpulsa'), $user->codigo_usuario, $filename);

            $file = Excel::create($filename, function($excel) use($data) {
                // Set the title
                $excel->setTitle('Reporte reto 4');

                $excel->sheet('Reporte reto 4', function($sheet) use($data) {
                    $sheet->setAllBorders('thin');
                /*
                    foreach ($data as $value) {

                        $sheet->appendRow([
                            $value->nombre_proyecto,
                            $value->nit,
                            $value->nombre_usuario,
                            $value->primer_apellido_persona,
                            $value->segundo_apellido_persona,
                            $value->tipo_identificacion_usuario,
                            $value->identificacion_usuario,
                            $value->movil_usuario,
                        ]);
                    }
*/
                });
            })->string('xlsx');

            // Store file to s3
            Storage::put($filepath, $file, 'public');

            // File valid
            if(!Storage::has($filepath)) {
                throw new \Exception("Error recuperando xlsx reporte reto 4 File($filepath).");
            }

            // Get url
            $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);

            // Send mail
            $data = [];
            $data['_template'] = 'emails.report';
            $data['_subject'] = 'Reporte reto 4';
            $data['_to'] = $user->correo_electronico;
            $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
            $data['_inst'] = Institucion::institution('innpulsa');
            $data['_url'] = $fileurl;
            SendEmail::notification($data);

            
            Log::debug('***************************************');
            
            Log::debug(['file'=>$file]);
            
            // Log::debug($fileurl);
            
        
        }catch(\Exception $e) {
            Log::error(sprintf('%s:%s', 'ReportReto4:Command', $e->getMessage()));
            abort(500);
        }
        
    }
}
