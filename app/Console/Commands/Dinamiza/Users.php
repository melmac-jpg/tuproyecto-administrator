<?php

namespace App\Console\Commands\Reports;

use Illuminate\Console\Command;

use Log, Storage, Excel, DB, SendEmail;

use App\Models\Seguridad\Usuario, App\Models\Param\Institucion, App\Models\Core\Estado, App\Models\Seguridad\Rol;

class Users extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'dinamiza:users {user} {institution} {filters}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Reporte usuarios de dinamiza en xlsx';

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
        // try {
        //     $header = $data = $matriz = [];
        //     $filters = $this->argument('filters');

        //     // Valid arguments
        //     $user = Usuario::find($this->argument('user'));
        //     if(!$user instanceof Usuario) {
        //         throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
        //     }

        //     $institution = Institucion::find($this->argument('institution'));
        //     if(!$institution instanceof Institucion) {
        //         throw new \Exception("Error recuperando institucion {$this->argument('institution')}.");
        //     }

        //     $query = Usuario::query();
        //     $query->select('identificacion_usuario', 'movil_usuario', 'usuario.codigo_usuario', 
        //         DB::raw('lower(usuario.correo_electronico) as correo_electronico'),
        //         DB::raw("initcap( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) as nombre_usuario"),
        //         DB::raw('(CASE WHEN usuario_evento.codigo_usuario_evento IS NOT NULL THEN TRUE ELSE FALSE END) AS assist_to_event'),
        //         'usuario_evento.codigo_usuario_evento'
        //     );

        //     $query->join('core.persona','usuario.codigo_usuario','=','persona.codigo_usuario');
        //     $query->leftJoin('core.ciudad', 'usuario.codigo_ciudad', '=', 'ciudad.codigo_ciudad');
        //     $query->leftJoin('core.pais', 'ciudad.codigo_pais', '=', 'pais.codigo_pais');

        //     //  User institution
        //     $query->join('core.usuario_institucion', function($join) {
        //         $join->on('usuario.codigo_usuario', '=', 'usuario_institucion.codigo_usuario')
        //             ->where('usuario_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
        //             ->whereNotIn('usuario_institucion.codigo_estado', [Estado::getState('inactive'), Estado::getState('removed')]);
        //     });

        //     $query->leftJoin('core.usuario_evento', function($join) use($filters){
        //         $join->on('usuario_institucion.codigo_usuario_institucion', '=', 'usuario_evento.codigo_usuario_institucion')
        //             ->where('usuario_evento.codigo_evento', '=', $filters['codigo_evento']);
        //     });
            
        //     if( isset($filters['codigo_convocatoria']) && !empty($filters['codigo_convocatoria']) ) {
        //         $query->join('core.registro_fase_usuario', 'usuario.codigo_usuario', '=', 'registro_fase_usuario.codigo_usuario');
        //         $query->join('core.fase', 'fase.codigo_fase', '=', 'registro_fase_usuario.codigo_fase');
        //         $query->join('core.convocatoria', 'fase.codigo_convocatoria', '=', 'convocatoria.codigo_convocatoria');
        //         $query->where('convocatoria.codigo_convocatoria', '=', $filters['codigo_convocatoria']);
        //     }

        //     if( isset($filters['fecha_nacimiento_usuario']) && !empty($filters['fecha_nacimiento_usuario']) ) {
        //         $query->where("usuario.fecha_nacimiento_usuario", '=', $filters['fecha_nacimiento_usuario']);
        //     }
            
        //     if( isset($filters['codigo_nivel_educacion']) && !empty($filters['codigo_nivel_educacion']) ) {
        //         $query->where("persona.codigo_nivel_educacion", '=', $filters['codigo_nivel_educacion']);
        //     }
            
        //     if( isset($filters['codigo_lista_ocupacion']) && !empty($filters['codigo_lista_ocupacion']) ) {
        //         $query->where("persona.codigo_lista_ocupacion", '=', $filters['codigo_lista_ocupacion']);
        //     }

        //     if( isset($filters['codigo_ciudad']) && !empty($filters['codigo_ciudad']) ) {
        //         $query->where("usuario.codigo_ciudad", '=', $filters['codigo_ciudad']);
        //     }
            
        //     if( isset($filters['codigo_localidad_ciudad']) && !empty($filters['codigo_localidad_ciudad']) ) {
        //         $query->where("usuario.codigo_localidad_ciudad", '=', $filters['codigo_localidad_ciudad']);
        //     }

        //     if( isset($filters['codigo_barrio_localidad']) && !empty($filters['codigo_barrio_localidad']) ) {
        //         $query->where("usuario.codigo_barrio_localidad", '=', $filters['codigo_barrio_localidad']);
        //     }
            
        //     if( isset($filters['codigo_estrato']) && !empty($filters['codigo_estrato']) ) {
        //         $query->where("persona.codigo_estrato", '=', $filters['codigo_estrato']);
        //     }
            
        //     if( isset($filters['codigo_tipo_vivienda']) && !empty($filters['codigo_tipo_vivienda']) ) {
        //         $query->where("persona.codigo_tipo_vivienda", '=', $filters['codigo_tipo_vivienda']);
        //     }
            
        //     if( isset($filters['jefe_hogar']) && !empty($filters['jefe_hogar']) ) {
        //         $query->where("persona.jefe_hogar", '=', $filters['jefe_hogar']);
        //     }

        //     if( isset($filters['codigo_sector_trabajo']) && !empty($filters['codigo_sector_trabajo']) ) {
        //         $query->where("persona.codigo_sector_trabajo", '=', $filters['codigo_sector_trabajo']);
        //     }

        //     if( isset($filters['enterprise']) && !empty($filters['enterprise']) ) {
        //         $query->whereIn('usuario.codigo_usuario', function($query)
        //         {
        //             $query->select(DB::raw('distinct "usuario"."codigo_usuario"
        //             from "core"."entidad"
        //             inner join "seguridad"."usuario" on "entidad"."seg_codigo_usuario" = "usuario"."codigo_usuario"'));
        //         });
        //     }
            
        //     if( isset($filters['codigo_autodenominacion']) && !empty($filters['codigo_autodenominacion']) ) {
        //         $query->where("persona.codigo_autodenominacion", '=', $filters['codigo_autodenominacion']);
        //     }
            
        //     if( isset($filters['codigo_grupo_poblacional']) && !empty($filters['codigo_grupo_poblacional']) ) {
        //         $query->where("persona.codigo_grupo_poblacional", '=', $filters['codigo_grupo_poblacional']);
        //     }
            
        //     if( isset($filters['codigo_grupo_comunitario']) && !empty($filters['codigo_grupo_comunitario']) ) {
        //         $query->where("persona.codigo_grupo_comunitario", '=', $filters['codigo_grupo_comunitario']);
        //     }
            
        //     if( isset($filters['codigo_grupo_social']) && !empty($filters['codigo_grupo_social']) ) {
        //         $query->where("persona.codigo_grupo_social", '=', $filters['codigo_grupo_social']);
        //     }
            
        //     if( isset($filters['discapacidad']) && !empty($filters['discapacidad']) ) {
        //         $query->where("persona.discapacidad", '=', $filters['discapacidad']);
        //     }

        //     if( isset($filters['nombre_usuario']) && !empty($filters['nombre_usuario']) ) {
        //         $query->whereRaw("(COALESCE(trim(usuario.nombre_usuario), '') || ' ' || COALESCE(trim(persona.primer_apellido_persona), '') || ' ' || COALESCE(trim(persona.segundo_apellido_persona), '')) ilike '%".trim($filters['nombre_usuario'])."%'");
        //     }

        //     $query->where('usuario.tipo_usuario', '=',  Usuario::typeUser('person'));
        //     $query->orderBy('usuario.nombre_usuario', 'asc');

        //     $usuarios = $query->get();

        //     // Prepare header
        //     $header = [];
        //     $header[] = 'Nombre';
        //     $header[] = 'Primer apellido';
        //     $header[] = 'Segundo apellido';
        //     $header[] = 'Género';
        //     $header[] = 'Ciudad de nacimiento';
        //     $header[] = 'Fecha de nacimiento';
        //     $header[] = 'Celular';
        //     $header[] = 'Nivel de educación';
        //     $header[] = 'Sector donde trabaja';
        //     $header[] = 'Tipo de documento';
        //     $header[] = 'Número de identificación';
        //     $header[] = 'Estado civil';
        //     $header[] = 'Ciudad de residencia';
        //     $header[] = 'Comuna/Corregimiento';
        //     $header[] = 'Barrio';
        //     $header[] = 'Estrato';
        //     $header[] = 'Tipo de vivienda';
        //     $header[] = 'Cabeza de familia o jefe de hogar';
        //     $header[] = 'Ocupación actual';
        //     $header[] = 'Tiene empresa o unidad productiva';
        //     $header[] = 'Sector donde trabaja';
        //     $header[] = 'Nivel de inglés';
        //     $header[] = 'Autodenominación';
        //     $header[] = 'Grupo poblacional';
        //     $header[] = 'Grupo comunitario';
        //     $header[] = 'Grupo social';
        //     $header[] = 'Discapacidad';

        //     //Prepare data
        //     $data = collect([]);
        //     foreach ($usuarios as $register)
        //     {
        //         unset($record);
        //         $record[] = $register->nombre_usuario;
        //         $record[] = $register->correo_electronico;
        //         $record[] = $register->apellido_usuario;
        //         $record[] = $register->fecha_nacimiento_usuario;
        //         $record[] = Usuario::getGender($register->genero_persona);
        //         $record[] = $register->nombre_pais;
        //         $record[] = $register->nombre_departamento;
        //         $record[] = $register->nombre_ciudad;
        //         $record[] = $register->asociado;
        //         $record[] = $register->nombnre_profesion_persona;
        //         $record[] = $register->nombre_ocupacion_persona;
        //         $record[] = $register->fecha_registro_info_basica;
        //         $record[] = $register->nombre_canal;

        //         $data[] = $record;
        //     }
            
        //     // Prepare file
        //     $filename = sprintf('%s_%s.xlsx', 'usuarios', date('YmdHms'));
        //     $filepath = sprintf('reports/%s/%s/%s', $institution->codigo_institucion, $user->codigo_usuario, $filename);

        //     $file = Excel::create($filename, function($excel) use($header, $data) {
        //         $excel->sheet('Usuarios', function($sheet) use($header, $data) {
        //             // Titles
        //             $sheet->appendRow($header);
        //             // Data
        //             $sheet->rows($data);
        //          });
        //     })->string('xlsx');

        //     // Store file to s3
        //     Storage::put($filepath, $file, 'public');

        //     // File valid
        //     if(!Storage::has($filepath)) {
        //         throw new \Exception("Error recuperando xlsx reporte usuarios File($filepath).");
        //     }

        //     // Get url
        //     $fileurl = \AWS::createClient('s3')->getObjectUrl(config('filesystems.disks.s3.bucket'), $filepath);

        //     activity()
        //         ->performedOn($user)
        //         ->withProperties([
        //             'attributes' => [
        //                 'user' => $user->nombre_usuario,
        //                 'user_id' => $user->codigo_usuario,
        //                 'report' => $filename
        //             ] 
        //         ])
        //     ->log('activitylog.reports');

        //     // Send mail
        //     $data = [];
        //     $data['_template'] = 'emails.report';
        //     $data['_subject'] = "Reporte usuarios";
        //     $data['_to'] = $user->correo_electronico;
        //     $data['_to_name'] = ucwords(strtolower($user->nombre_usuario));
        //     $data['_inst'] = $institution->codigo_institucion;
        //     $data['_url'] = $fileurl;
        //     SendEmail::notification($data);

        // }catch(\Exception $e) {
        //     Log::error(sprintf('%s:%s', 'Users:command', $e->getMessage()));
        //     abort(500);
        // }
    }
}
