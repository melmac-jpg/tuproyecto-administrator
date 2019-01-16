<?php

namespace App\Http\Controllers\Reportes\Dinamiza;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

use DB;

use App\Models\Core\NivelEducacion, App\Models\Core\ListaOcupacion, App\Models\Core\LocalidadCiudad, App\Models\Core\BarrioLocalidad, App\Models\Core\Estrato, App\Models\Core\TipoVivienda, App\Models\Core\SectorTrabajo, App\Models\Core\Autodenominacion, App\Models\Core\GrupoPoblacional, App\Models\Core\GrupoComunitario, App\Models\Core\GrupoSocial, App\Models\Seguridad\Usuario, App\Models\Core\Estado;

class ReporteUsuarioController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $stratum = Estrato::stratum();
		$zone = BarrioLocalidad::zone([]);
		$workSector = SectorTrabajo::workSector();
		$socialGroup = GrupoSocial::socialGroup();
		$housingType = TipoVivienda::housingType();
		$locations = LocalidadCiudad::locations([]);
		$levels = NivelEducacion::levelsEducation();
		$employment = ListaOcupacion::employmentList();
		$communityGroup = GrupoComunitario::communityGroup();
		$selfDomination = Autodenominacion::selfDomination();
		$populationGroup = GrupoPoblacional::populationGroup();
        return view('reports.dinamiza.users.index', compact('levels', 'employment', 'zone', 'stratum', 'locations', 'housingType', 'workSector', 'selfDomination', 'populationGroup', 'communityGroup', 'socialGroup'));
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        // $filters = $request->all();
        // $query = Usuario::query();
        //     $query->select('movil_usuario', 'usuario.codigo_usuario', 'genero_persona', 'fecha_nacimiento_usuario', 'codigo_nivel_educacion', 'codigo_sector_trabajo', 'nombre_tipo_identificacion', 'identificacion_usuario', 'estado_civil_persona', 'cor_codigo_ciudad', 'codigo_localidad_ciudad', 'codigo_barrio_localidad', 'codigo_estrato', 'codigo_tipo_vivienda', 'jefe_hogar', 'codigo_lista_ocupacion', 'codigo_sector_trabajo', 'codigo_nivel_educacion', 'codigo_autodenominacion', 'codigo_grupo_poblacional', 'codigo_grupo_comunitario', 'codigo_grupo_social', 'discapacidad',
        //         DB::raw("initcap( usuario.nombre_usuario) as nombre_usuario"),
        //         DB::raw("initcap( persona.primer_apellido_persona) as primer_apellido_persona"),
        //         DB::raw("initcap( persona.segundo_apellido_persona) as segundo_apellido_persona")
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

        //     $query->leftJoin('core.tipo_identificacion', 'usuario.tipo_identificacion_usuario', 'tipo_identificacion.codigo_tipo_identificacion');
            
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

        //     return $query->get();
        // \Artisan::queue('dinamiza:users', [
        //     'user' => \Auth::user()->codigo_usuario,
        //     'institution' => session('institution')->codigo_institucion,
        //     'filters' => $request->all()
        // ]);

        // return redirect()->route('reportes.dinamiza.usuarios.index')->with('message', trans('app.reports.success', ['email' => \Auth::user()->correo_electronico]));
    }
}
