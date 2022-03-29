<?php

namespace App\Console\Commands;

use App\Models\Core\Asesoria;
use App\Models\Param\Institucion;
use App\Models\Seguridad\Usuario;
use Illuminate\Console\Command;
use Log, DB, Excel, Storage, SendEmail;

class Mentorias extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'admin:mentorias {user} {institution}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Make report of general of mentoring';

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
      \Log::info("codigo de usuario: " . $this->argument('user'));
      \Log::info("codigo de institucion: " . $this->argument('institution'));

      // Valid user
      $user = Usuario::find($this->argument('user'));
      if(!$user instanceof Usuario) {
        throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
      }

      $institution = Institucion::find($this->argument('institution'));
      if(!$institution instanceof Institucion) {
        throw new \Exception("Error recuperando institucion {$this->argument('institution')}.");
      }

      $query = Asesoria::query();
      $query->select(
        //  'asesoria.codigo_asesoria',
          'asesoria.fecha_asesoria',
          'asesoria.hora_asesoria',
          DB::raw("CONCAT( mentor.nombre_usuario, ' ', p_mentor.primer_apellido_persona ) as nombre_mentor"),
          DB::raw("CONCAT( mentorizado.nombre_usuario, ' ', p_mentorizado.primer_apellido_persona ) as nombre_mentorizado"),
          'at_mentor.fecha_aceptacion_terminos',
          'usuario_entidad.nombre_usuario as nombre_entidad',
          'mentor.identificacion_usuario as identificacion_mentor',
          'mentor.correo_electronico as email_mentor',
          'mentorizado.identificacion_usuario as identificacion_mentorizado',
          'mentorizado.correo_electronico as correo_mentorizado',
          'estado.nombre_estado'
        );
      $query->join('aprende.asesoria_institucion as ai', 'asesoria.codigo_asesoria', '=', 'ai.codigo_asesoria');
      $query->join('core.estado', 'ai.codigo_estado', '=', 'estado.codigo_estado');
      $query->join('seguridad.usuario as mentor', 'asesoria.seg_codigo_usuario', '=', 'mentor.codigo_usuario');
      $query->join('core.persona as p_mentor', 'mentor.codigo_usuario', '=', 'p_mentor.codigo_usuario');
      $query->join('core.usuario_institucion as ui_mentor', 'mentor.codigo_usuario', '=', 'ui_mentor.codigo_usuario');
      $query->join('seguridad.aceptacion_terminos as at_mentor', 'ui_mentor.codigo_usuario_institucion', '=', 'at_mentor.codigo_usuario_institucion');
      $query->join('param.version_terminos as vt', 'at_mentor.codigo_version_terminos', '=', 'vt.codigo_version_terminos');
      $query->join('param.terminos_condiciones as tc', 'vt.codigo_terminos_condiciones', '=', 'tc.codigo_terminos_condiciones');
      $query->join('seguridad.usuario as mentorizado', 'asesoria.codigo_usuario', '=', 'mentorizado.codigo_usuario');
      $query->join('core.persona as p_mentorizado', 'mentorizado.codigo_usuario', '=', 'p_mentorizado.codigo_usuario');
      $query->join('core.entidad', 'asesoria.codigo_entidad', '=', 'entidad.codigo_entidad');
      $query->join('seguridad.usuario as usuario_entidad', 'entidad.codigo_usuario', '=', 'usuario_entidad.codigo_usuario');
      $query->where('ai.codigo_institucion', '=', $institution->codigo_institucion);
      $query->where('tc.tipo_terminos', '=', 4);
      $query->orderBy('asesoria.fecha_asesoria', 'ASC');
      $query->orderBy('asesoria.hora_asesoria', 'ASC');
     // $query->limit(15);
      $dataQuery = $query->get();

      

      $filename = sprintf('%s_%s.xlsx', 'reporte_general_mentoria', date('YmdHms'));
      $filepath = sprintf('reports/%s/%s/%s', $institution->codigo_institucion, $user->codigo_usuario, $filename);

      \Log::info('codigo institucion: ' . $institution->codigo_institucion);
      \Log::info('codigo usuario: ' . $user->codigo_usuario);

      foreach ($dataQuery as $key => $value) {

           $mentor = Asesoria::getMentor($value->codigo_asesoria);
     
            if ( $mentor instanceof Asesoria){
                $attached = $mentor->attachedAdvice()->get();

                if ( $attached->count() > 0) {

                    foreach ($attached as $value) {
                        $output[] = trim($value->direccion_adjunto);
                    }

                    $dataQuery[$key]->attached = implode(" , \n", $output);

                } else {
                    $dataQuery[$key]->attached = 'Sin adjuntos';
                }

            }else{
                $dataQuery[$key]->attached = 'Sin adjuntos';
            }

        \Log::info('adjuntos?: ' . $key . ' ' . $dataQuery[$key]->attached);

      }


      $file = Excel::create($filename, function($excel) use ($dataQuery) {
        $excel->sheet('Reporte evento', function($sheet)  use($dataQuery) {
          $sheet->setAllBorders('thin');
          $array = array(
            'Fecha asignación mentor',
            'Hora asignación mentor',
            'Fecha de aceptación terminos mentor',
            'Nombre proyecto',
            'Mentor',
            //'Fecha aceptación solicitud',
            'Cédula mentor',
            'Email mentor',
            'Cédula emprendedor',
            'Nombre emprendedor',
            'Correo emprendedor',
            'Estado proceso',
            'Archivos adjuntos'
          );

          $sheet->rows(array(
            $array,
          ));

          foreach ($dataQuery as $value) {

            $sheet->appendRow([
              $value->fecha_asesoria,
              $value->hora_asesoria,
              $value->fecha_aceptacion_terminos,
              $value->nombre_entidad,
              $value->nombre_mentor,
              //$value->codigo_asesoria,
              $value->identificacion_mentor,
              $value->email_mentor,
              $value->identificacion_mentorizado,
              $value->nombre_mentorizado,
              $value->correo_mentorizado,
              $value->nombre_estado,
              $value->attached
            ]);
          }

          $abc = 'A';
          for ($n=0; $n<26; $n++) {
              $sheet->setWidth(array(
                $abc++ => 20,
              ));
          }

        });
      })->string('xlsx');

      \Log::info("Termino el excel \n");

      // Store file to s3
      Storage::put($filepath, $file, 'public');
      // File valid
      if(!Storage::has($filepath)) {
        throw new \Exception("Error recuperando xls reporte general de mentorias ($filepath).");
      }
      // Get url
      $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);
      // Send mail
      $data = [];
      $data['_template'] = 'emails.report';
      $data['_subject'] = 'Reporte general mentorias';
      $data['_to'] = $user->correo_electronico;
      $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
      $data['_inst'] = $institution->codigo_institucion;
      $data['_url'] = $fileurl;
      SendEmail::notification($data);
      \Log::info("Termino el reporte \n");
    }
}
