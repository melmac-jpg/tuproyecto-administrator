<?php

namespace App\Console\Commands\Rutan;

use Illuminate\Console\Command;
use Illuminate\Database\Eloquent\Collection;

use App\Models\Aprende\Mentoria,
    App\Models\Aprende\TagSesionMentoria,
    App\Models\Aprende\TareaMentoria,
    App\Models\Core\Asesoria,
    App\Models\Core\Convocatoria,
    App\Models\Core\Estado,
    App\Models\Param\Institucion,
    App\Models\Seguridad\Usuario;

use Log, DB, Excel, Storage, SendEmail;

class SessionReport extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'report:sessions_rutan {user} {institution} {program}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Make report of general of sessions';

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

            // Valid user
            $user = Usuario::find($this->argument('user'));
            if(!$user instanceof Usuario) {
              throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
            }

            $institution = Institucion::find($this->argument('institution'));
            if(!$institution instanceof Institucion) {
              throw new \Exception("Error recuperando institución {$this->argument('institution')}.");
            }

            $program = Convocatoria::find($this->argument('program'));
            if(!$program instanceof Convocatoria){
                throw new \Exception("Error recuperando programa {$this->argument('program')}.");
            }

            $query = Mentoria::query();
            $query->select(
                DB::raw("CONCAT( mentor.nombre_usuario, ' ', p_mentor.primer_apellido_persona ) as nombre_mentor"),
                'mentor.correo_electronico as correo_electronico_mentor',
                DB::raw("CONCAT( usuario.nombre_usuario, ' ', p_usuario.primer_apellido_persona ) as nombre_emprendedor"),
                'usuario.identificacion_usuario as cedula',
                'usuario.correo_electronico as correo_electronico',
                'usuario.movil_usuario as movil_usuario',
                'proyecto.nombre_usuario as nombre_proyecto',
                'ep.nombre_etapa_proyecto',
                'proyecto.biografia_usuario as descripcion_proyecto',
                'evento.nombre_evento as titulo_sesion',
                'evento.lugar_evento as lugar_evento',
                'ciudad.nombre_ciudad as nombre_ciudad',
                'evento.fecha_evento as fecha_sesion',
                'evento.hora_inicio_evento as hora_inicio',
                'evento.descripcion_evento as descripcion_sesion',
                'evento.fecha_fin_evento as fecha_fin',
                'evento.hora_fin_evento as hora_fin',
                'tem.nombre_tema_principal_evento as beneficio_otorgado',
                'om.descripcion_objetivo_mentoria as tema_sesion',
                'mentoria.objetivo_mentor as observaciones',
                'mentoria.fecha_finalizo_mentoria as aceptacion_sesion',
                'mentoria.fecha_finalizo_mentoria',
                'mentoria.codigo_mentoria as codigo_sesion',
                'mentoria.codigo_estado',
                'mentoria.descripcion_mentoria as descripcion_mentoria',
                'mentoria.duration_mentoring',
                'mentoria.fase as fase_proceso',
                'mentoria.recomendacion as recomendacion',
                'mentoria.objetivo_mentor as objetivo_mentor',
                'mentoria.seguimiento as seguimiento',
                'asesoria.codigo_estado as estado_mentoria',
                'tema_asesoria.nombre_tipo_asesoria',
            );
            $query->join('aprende.mentoria_institucion as mi', 'mentoria.codigo_mentoria', '=', 'mi.codigo_mentoria');
            $query->join('core.asesoria as asesoria', 'mentoria.codigo_asesoria', '=', 'asesoria.codigo_asesoria');

            //Mentoring Type
            $query->join('core.tipo_asesoria as tema_asesoria', 'asesoria.codigo_tipo_asesoria', '=', 'tema_asesoria.codigo_tipo_asesoria');

            //Emprendedor
            $query->join('seguridad.usuario as usuario', 'mentoria.codigo_usuario', '=', 'usuario.codigo_usuario');
            $query->join('core.persona as p_usuario', 'usuario.codigo_usuario', '=', 'p_usuario.codigo_usuario');



            //Mentor
            $query->join('seguridad.usuario as mentor', 'mentoria.seg_codigo_usuario', '=', 'mentor.codigo_usuario');
            $query->join('core.persona as p_mentor', 'mentor.codigo_usuario', '=', 'p_mentor.codigo_usuario');

            //Proyecto
            $query->join('core.entidad', 'asesoria.codigo_entidad', '=', 'entidad.codigo_entidad');
            $query->join('seguridad.usuario as proyecto', 'entidad.codigo_usuario', '=', 'proyecto.codigo_usuario');

            //Datos proyecto
            $query->join( 'core.usuario_institucion as ui', 'proyecto.codigo_usuario', '=', 'ui.codigo_usuario' );
            $query->join( 'core.dato_entidad as de', 'ui.codigo_usuario_institucion', '=', 'de.codigo_usuario_institucion' );
            $query->join( 'core.etapa_proyecto as ep', 'ep.codigo_etapa_proyecto', '=', 'de.codigo_etapa_proyecto' );

            $query->leftjoin( 'core.evento as evento', 'evento.codigo_evento', '=', 'mentoria.codigo_evento' );
            $query->join( 'core.ciudad as ciudad', 'evento.codigo_ciudad', '=', 'ciudad.codigo_ciudad' );
            $query->join( 'core.tema_principal_evento as tem', 'tem.codigo_tema_principal_evento', '=', 'evento.codigo_tema_principal_evento' );
            $query->leftjoin( 'aprende.objetivo_mentoria as om', 'om.codigo_mentoria', '=', 'mentoria.codigo_mentoria' );
            $query->leftjoin( 'aprende.tag_sesion_mentoria as ts', 'ts.codigo_mentoria', '=', 'mentoria.codigo_mentoria' );

            $query->groupBy('nombre_mentor', 'nombre_emprendedor', 'mentoria.codigo_mentoria', 'usuario.identificacion_usuario', 'usuario.correo_electronico',
              'usuario.movil_usuario', 'proyecto.nombre_usuario', 'ep.nombre_etapa_proyecto', 'proyecto.biografia_usuario',
              'evento.hora_inicio_evento', 'evento.fecha_evento', 'evento.fecha_fin_evento','evento.hora_fin_evento','evento.nombre_evento',
              'evento.lugar_evento', 'evento.descripcion_evento','om.descripcion_objetivo_mentoria', 'ciudad.nombre_ciudad',
              'mentor.correo_electronico', 'tema_asesoria.nombre_tipo_asesoria', 'tem.nombre_tema_principal_evento', 'asesoria.codigo_estado');

            $query->where('mi.codigo_institucion', '=', $institution->codigo_institucion);
            $query->orderBy('mentoria.codigo_mentoria', 'DESC');

            $data_query = $query->get();

            // Prepare header
            $header = [];
            $header[] = 'Código Sesión';
            $header[] = 'Nombre Acompañante';
            $header[] = 'Correo Acompañante';
            $header[] = 'Tema De Acompañamiento';
            $header[] = 'Estado Acompañamiento';
            $header[] = 'Titulo Sesión';
            $header[] = 'Descripción Sesión';
            $header[] = 'Ciudad';
            $header[] = 'Link O Lugar Reunión';
            $header[] = 'Fecha Inicio';
            $header[] = 'Hora Inicio';
            $header[] = 'Fecha Fin';
            $header[] = 'Hora Fin';
            $header[] = 'Beneficio Otorgado';
            $header[] = 'Descripción Intervención';
            $header[] = 'Acuerdos O Plan De Acción';
            $header[] = 'Información Emprendimiento';
            $header[] = 'Fase Del Proceso';
            $header[] = 'Recomendación Siguiente Etapa';
            $header[] = 'Observaciones';





            //Prepare data
            $data = collect([]);

            foreach ($data_query as $value)
            {

              $agreements = TareaMentoria::select('descripcion_tarea_mentoria')
                                        ->where('codigo_mentoria', $value->codigo_sesion )
                                        ->get();

              if (count($agreements) > 0) {
                $deal_plan = [];
                foreach ($agreements as $agreement) {
                    $deal_plan[] = $agreement->descripcion_tarea_mentoria;
                }
                $deal_plan_portion = "- " . implode("\n- ", $deal_plan);
                $value->acuerdos_plan_accion = $deal_plan_portion;

              }
              else {
                  $value->acuerdos_plan_accion = '---';
              }

              $info_entrepreneurship = TagSesionMentoria::select(DB::raw("CONCAT( nombre_tag_sesion_mentoria, ': ', valor_tag_sesion_mentoria ) as informacion_emprendimiento"))
                                        ->where('codigo_mentoria', $value->codigo_sesion )
                                        ->get();

              if (count($info_entrepreneurship) > 0) {
                  $info = [];
                  foreach ($info_entrepreneurship as $info_en) {
                    $info[] = $info_en->informacion_emprendimiento;
                  }
                $info_portion = "- " . implode("\n- ", $info);
                $value->informacion_emprendimiento = $info_portion;

              }else {
                $value->informacion_emprendimiento = '---';
              }



              if ( $value->aceptacion_sesion ) {
                $value->aceptacion_sesion = $value->fecha_finalizo_mentoria;
              }else{
                $value->aceptacion_sesion ='No';
              }

              if( $value->codigo_estado == Estado::getState('active') ) {
                  $value->codigo_estado = 'Sesión en Desarrollo';
              } elseif( $value->codigo_estado == Estado::getState('closed') || $value->codigo_estado == Estado::getState('pending_accept_session') ) {
                  $value->codigo_estado = 'Sesión Finalizada';
              } elseif ( $value->codigo_estado == Estado::getState('removed') ) {
                  $value->codigo_estado = 'Sesión Cancelada';
              }else {
                $value->codigo_estado = 'Pendiente';
              }

              if ($value->duration_mentoring != '') {
                  $cadena = explode(',', trim($value->duration_mentoring));
                  if ($cadena[0] == '') {
                      $cadena[0] = 0;
                  }
                  if ($cadena[1] == '') {
                      $cadena[1] = 1;
                  }
                  $value->duration_mentoring = "$cadena[0] horas y $cadena[1] minutos";
              };


              unset($record);

              $record   = [];
              $record[] = $value->codigo_sesion;
              $record[] = $value->nombre_mentor;
              $record[] = $value->correo_electronico_mentor;
              $record[] = $value->nombre_tipo_asesoria;
              $record[] = $value->Estado::getNameState($value->estado_mentoria);
              $record[] = $value->titulo_sesion;
              $record[] = $value->descripcion_sesion; //mismo de desarrollo de sesión
              $record[] = $value->nombre_ciudad;
              $record[] = $value->lugar_evento;
              $record[] = $value->fecha_sesion;
              $record[] = $value->hora_inicio;
              $record[] = $value->fecha_fin;
              $record[] = $value->hora_fin;
              $record[] = $value->beneficio_otorgado;
              $record[] = $value->descripcion_mentoria;
              $record[] = $value->acuerdos_plan_accion;
              $record[] = $value->informacion_emprendimiento;
              $record[] = $value->fase_proceso;
              $record[] = $value->recomendacion;
              $record[] = $value->objetivo_mentor;

              $data[] = $record;

            }

            \Log::info("Fin Consulta \n");

            // Prepare file
            $filename = sprintf('%s_%s_%s_%s.xlsx', 'sessions', '_general', $program->url_convocatoria, date('YmdHms'));
            $filepath = sprintf('reports/%s/%s/%s', $institution->codigo_institucion, $user->codigo_usuario, $filename);

            $file = Excel::create($filename, function($excel) use($header, $data) {
                $excel->sheet('data', function($sheet) use($header, $data) {
                    // Titles
                    $sheet->appendRow($header);
                    // Data
                    $sheet->rows($data);
                });
            })->string('xlsx');
            \Log::info("Excel created \n");

            // Store file to s3
            Storage::put($filepath, $file, 'public');

            // File valid
            if(!Storage::has($filepath)) {
                throw new \Exception("Error recuperando xlsx reporte general sesiones ruta emprendimiento File($filepath).");
            }

            // Get url
            $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);
            \Log::info("Excel saved \n");

            // Send mail
            $data = [];
            $data['_template'] = 'emails.report';
            $data['_subject']  = "Reporte Sesiones";
            $data['_to']       = $user->correo_electronico;
            $data['_to_name']  = ucwords(strtolower($user->nombre_usuario));
            $data['_inst']     = $institution->codigo_institucion;
            $data['_url']      = $fileurl;

            SendEmail::notification($data);

            \Log::info("Email send => session report \n");

      } catch(\Exception $e) {
        Log::error(sprintf('%s:%s', 'SessionReport:command', $e->getMessage()));
        abort(500);
      }

    }
}
