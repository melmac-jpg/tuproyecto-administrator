<?php

namespace App\Console\Commands\Reports;

use Illuminate\Console\Command;

use Log, Storage, Excel, DB, SendEmail;

use App\Models\Seguridad\Usuario, App\Models\Param\Institucion, App\Models\Core\Estado, App\Models\Seguridad\Rol;

class UsersModule extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reports:usersmodule {user} {institution} {filters}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Reporte usuarios en xls';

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
            $header = $data = [];

            // Valid arguments
            $user = Usuario::find($this->argument('user'));
            if(!$user instanceof Usuario) {
                throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
            }

            $institution = Institucion::find($this->argument('institution'));
            if(!$institution instanceof Institucion) {
                throw new \Exception("Error recuperando institucion {$this->argument('institution')}.");
            }

            $usuarios = Usuario::getUsers( $this->argument('filters') )->get();

            // Prepare header
            $header = [];
            $header[] = 'Nombre';
            $header[] = 'Número de identificación';
            $header[] = 'Género';
            $header[] = 'Correo Electrónico';
            $header[] = 'Nick Name';
            $header[] = 'Fecha de Nacimiento';
            $header[] = 'Departamento';
            $header[] = 'Municipio';
            $header[] = 'Fecha Aceptación de Términos';
            $header[] = 'Teléfono';
            $header[] = 'Celular';
            $header[] = 'Dirección';

            $data = collect([]);
            foreach ($usuarios as $usuario)
            {
                unset($record);
                $record[] = $usuario->nombre_usuario;
                $record[] = $usuario->identificacion_usuario;
                $record[] = isset(Usuario::$gender[$usuario->genero_persona]) ? Usuario::$gender[$usuario->genero_persona]: '';
                $record[] = $usuario->correo_electronico;
                $record[] = $usuario->nickname_usuario;
                $record[] = $usuario->fecha_nacimiento_usuario;
                $record[] = $usuario->nombre_departamento;
                $record[] = $usuario->nombre_ciudad;
                $record[] = $usuario->fecha_aceptacion_terminos;
                $record[] = $usuario->telefono_usuario;
                $record[] = $usuario->movil_usuario;
                $record[] = $usuario->direccion_usuario;
                $data[] = $record;
            }
            
            // Prepare file
            $filename = sprintf('%s_%s.xls', 'usuarios', date('YmdHms'));
            $filepath = sprintf('reports/%s/%s/%s', $institution->codigo_institucion, $user->codigo_usuario, $filename);

            $file = Excel::create($filename, function($excel) use($header, $data) {
                $excel->sheet('Exportar Usuarios', function($sheet) use($header, $data) {
                    // Titles
                    $sheet->appendRow($header);
                    // Data
                    $sheet->rows($data);
                });
            })->string('xls');
            
            // Store file to s3
            Storage::put($filepath, $file, 'public');
            // File valid
            if(!Storage::has($filepath)) {
                throw new \Exception("Error recuperando xls exportar usuarios File($filepath).");
            }

            // Get url
            $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);

            // Send mail
            $data = [];
            $data['_template'] = 'emails.report';
            $data['_subject'] = "Reporte usuarios";
            $data['_to'] = $user->correo_electronico;
            $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
            $data['_inst'] = $institution->codigo_institucion;
            $data['_url'] = $fileurl;
            SendEmail::notification($data);

        }catch(\Exception $e) {
            Log::error(sprintf('%s:%s', 'UsersModule:command', $e->getMessage()));
            abort(500);
        }
    }
}
