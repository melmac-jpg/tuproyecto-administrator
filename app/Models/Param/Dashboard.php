<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

use App\Models\Core\Estado, App\Models\Core\AsignacionJurado, App\Models\Core\DetalleVoucher, App\Models\Core\EtapaProyecto, App\Models\Core\ClaseEmprendimiento, App\Models\Seguridad\RolUsuario, App\Models\Seguridad\Rol, App\Models\Seguridad\Usuario;
use Custom\Innpulsa;
use DB;

class Dashboard extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'param.dashboard';

   	protected $primaryKey = 'codigo_dashboard';

   	public $timestamps = false;

	public static function data(array $filters = [])
	{
    $newData = [];
    $where = "WHERE fecha_registro_usuario >= NOW() - INTERVAL '5 months'";
    if (isset($filters['start_date']) && isset($filters['end_date'])) {
      $where = "WHERE fecha_registro_usuario >= '".$filters['start_date']. "' AND fecha_registro_usuario <= '".$filters['end_date']. "'";
    }

     $institution = session('institution')->slug_institucion;
    $information = ['usuarios', 'roles', 'registros', 'convocatorias', 'eventos','cursos', 'entidades', 'etapas', 'acompañamientos', 'mentores', 'articulos', 'discusiones', 'productos'];
    foreach ($information as $item) {
      switch ($item) {
        case 'usuarios':
          $query = "SELECT DATE_TRUNC('month', fecha_registro_usuario) AS x, COUNT(codigo_usuario) AS y FROM ". $institution.".estadistica_usuarios ". $where ."  GROUP BY DATE_TRUNC('month', fecha_registro_usuario) order by x ASC";
          //dd($query);
          $resultados = DB::select($query);
          $newData['usuarios'] = [
            'name' => 'Usuarios',
            'type' => 'line',
            'data' => [
              $resultados
            ],
            'colors' => [
              '#fff475', '#fff475'
            ]
          ];
          break;

        case 'roles':
          $query = "SELECT title AS x, COUNT(codigo_rol) AS y  FROM ". $institution.".estadistica_roles ". $where ." GROUP BY x";

          $resultados = DB::select($query);
          $newData['roles'] = [
            'name' => 'Roles',
            'type' => 'bar',
            'data' => [
              $resultados
            ],
            'colors' => [
              '#fff475', '#fff475'
            ]
          ];
          break;

        default:
          # code...
          break;
      }
    }

    // dd($newData['usuarios']['data'][0]);
    // exit;
		// $query = Dashboard::query();
		// $query->where('dashboard.codigo_institucion', session('institution')->codigo_institucion);
		// $data = $query->first();
		// if(!is_null($data)){
    //   // array eventos
    //   $newData['eventos'] = [
    //     'name' => 'Eventos',
    //     'type' => 'pie',
    //     'data' => [
    //       transtp('dashboard.events.course') => $data->eventos_curso,
    //       transtp('dashboard.events.expired') => $data->eventos_vencidos
    //     ],
    //     'colors' => [
    //       '#274555', '#58C9B9'
    //     ]
    //   ];

		// 	// array convocatorias
		// 	$newData['convocatorias'] = [
		// 		'name' => 'Convocatorias',
		// 		'type' => 'pie',
		// 		'data' => [
		// 			transtp('dashboard.programs.open') => $data->convocatorias_abiertas,
		// 			transtp('dashboard.programs.closed') => $data->convocatorias_cerradas
		// 		],
		// 		'colors' => [
		// 			'#2b90d9', '#3f4040'
		// 			// '#fff1b9', '#3f4040'
		// 		]
		// 	];

		// 	// array articulos
    //   $newData['articulos'] = [
		// 		'name' => 'Artículos',
		// 		'type' => 'pie',
		// 		'data' => [
		// 			transtp('dashboard.articles.approved') => $data->articulos_aprobados,
		// 			transtp('dashboard.articles.rejected') => $data->articulos_rechazados
		// 		],
		// 		'colors' => ['#E71D36', '#2EC4B6']
		// 	];

		// 	// etapa proyecto
    //   $projectStage = EtapaProyecto::query();
    //   $projectStage->select("numero_registro_etapa_proyecto",
    //     DB::raw("SUBSTRING(trim(etapa_proyecto.nombre_etapa_proyecto), 0, 30) as nombre_etapa_proyecto")
    //   );
		// 	$projectStage->where('codigo_institucion', $data->codigo_institucion);
    //   $projectStage->where('codigo_estado', Estado::getState('active'));
    //   $projectStage->where('numero_registro_etapa_proyecto', '>', 0);
    //   $projectStage->orderBy('numero_registro_etapa_proyecto', 'desc');
    //   $projectStage->limit(5);
    //   $arrayProjectStage = $projectStage->pluck('numero_registro_etapa_proyecto', 'nombre_etapa_proyecto')->toArray();

    //   // array etapa proyecto
		// 	$newData['etapaproyecto'] = [
		// 		'name' => 'Etapa proyecto',
		// 		'type' => 'pie',
    //     'data' => $arrayProjectStage,

		// 	];

		// 	// clases entidad
		// 	$entrepreneurshipClass = ClaseEmprendimiento::query();
		// 	$entrepreneurshipClass->join('core.clase_emprendimiento_insti', function($join) use($data){
		// 		$join->on('clase_emprendimiento.codigo_clase_emprendimiento', '=', 'clase_emprendimiento_insti.codigo_clase_emprendimiento')
		// 			->where('clase_emprendimiento_insti.codigo_institucion', '=', $data->codigo_institucion)
		// 			->where('clase_emprendimiento_insti.codigo_estado', '=', Estado::getState('active'));
		// 	});
		// 	$arrayEntrePreneur = $entrepreneurshipClass->pluck('numero_registro_clase_emprendimiento', 'nombre_clase_emprendimiento')->toArray();

		// 	// array clases entidad
		// 	$newData['claseentidad'] = [
		// 		'name' => 'Entidades',
		// 		'type' => 'pie',
		// 		'data' => $arrayEntrePreneur,
		// 		'colors' => ['#ff7473', '#ffc952']
		// 	];

		// 	// array acompañamientos
		// 	$newData['acompanamientos'] = [
		// 		'name' => 'Acompañamientos',
		// 		'type' => 'pie',
		// 		'data' => [
		// 			transtp('dashboard.accompaniments.minusthree') => $data->numero_acompanamientos_menos_tres,
		// 			transtp('dashboard.accompaniments.three') => $data->numero_acompanamientos_tres,
		// 			transtp('dashboard.accompaniments.six') => $data->numero_acompanamientos_seis
		// 		]
    //   ];

    //   // num llaves asignadas
    //   $voucher = DetalleVoucher::query();
    //   $voucher->select(DB::raw("trim(estado.nombre_estado) as nombre_estado_llave"),
    //     DB::raw("COALESCE(COUNT(codigo_detalle_voucher),0) numerollaves")
    //   );
    //   $voucher->join('core.voucher', function($join){
    //     $join->on('voucher.codigo_voucher', '=', 'detalle_voucher.codigo_voucher')
    //           ->where('voucher.codigo_institucion', '=', session('institution')->codigo_institucion);
    //     });

    //   $voucher->join('core.estado', 'estado.codigo_estado', '=', 'detalle_voucher.codigo_estado');
    //   $voucher->whereIn('detalle_voucher.codigo_estado', [Estado::getState('active'), Estado::getState('pending')]);
    //   $voucher->orderBy('estado.nombre_estado');
    //   $voucher->groupBy('estado.codigo_estado');
    //   $voucher->having(DB::raw("COUNT(codigo_detalle_voucher)"), '>', 0);
    //   $voucher->limit(2);
    //   $arrayData = [];
    //   $arrayData = $voucher->pluck('numerollaves', 'nombre_estado_llave')->toArray();

    //   if(!empty($arrayData)){

    //       // array llaves asignadas
    //       $newData['llavesasignadas'] = [
    //         'name' => 'Num llaves asignadas',
    //         'type' => 'pie',
    //         'data' => $arrayData,
    //         'colors' => ['#C16200', '#881600']
    //       ];
    //   }

    //   // conversaciones aldea
    //   $asignacion_jurado = AsignacionJurado::query();
    //   $asignacion_jurado->select("estado.nombre_estado",
    //     DB::raw("COUNT(codigo_asignacion_jurado) numeroconversaciones")
    //   );
    //   $asignacion_jurado->join('core.registro_fase_usuario as rfu', 'rfu.codigo_registro_fase_usuario', '=', 'asignacion_jurado.codigo_registro_fase_usuario');
    //   $asignacion_jurado->join('core.registro_convocatoria as rc', 'rc.codigo_registro_convocatoria', '=', 'rfu.codigo_registro_convocatoria');
    //   $asignacion_jurado->join('core.convocatoria', function($join){
    //     $join->on('convocatoria.codigo_convocatoria', '=', 'rc.codigo_convocatoria')
    //     ->where('convocatoria.codigo_institucion', '=', session('institution')->codigo_institucion)
    //     ->where('convocatoria.codigo_convocatoria', '=', Innpulsa::$challenge_reto1);
    //   });

    //   $asignacion_jurado->join('core.estado', 'estado.codigo_estado','asignacion_jurado.codigo_estado');
    //   $asignacion_jurado->whereIn('asignacion_jurado.codigo_estado',[Estado::getState('evaluated'), Estado::getState('removed')]);
    //   $asignacion_jurado->groupBy('estado.codigo_estado');
    //   $asignacion_jurado->having(DB::raw("COUNT(codigo_asignacion_jurado)"), '>', 0);

    //   $arrayData = [];
    //   $arrayData = $asignacion_jurado->pluck('numeroconversaciones', 'nombre_estado')->toArray();

    //   if(!empty($arrayData)){
    //       // array llaves categorias proyecto
    //     $newData['numconversaciones'] = [
    //       'name' => 'Conversaciones Aldea',
    //       'type' => 'pie',
    //       'data' => $arrayData,
    //       'colors' => [
    //         '#2b90d9', '#3f4040', '#50198B'
    //       ]
    //     ];
    //   }

		// 	// top mentores
		// 	$mentor = RolUsuario::query();
		// 	$mentor->select('usuario_institucion.numero_acompanamientos AS numeroacompanamientos',
		// 		DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS nombre_usuario")
		// 	);
		// 	$mentor->join('core.usuario_institucion', function($join) use($data){
		// 		$join->on('rol_usuario.user_id', '=', 'usuario_institucion.codigo_usuario')
		// 			->where('rol_usuario.codigo_institucion', '=', $data->codigo_institucion)
		// 			->where('rol_usuario.role_id', '=', Rol::getRol('mentor'));
		// 	});
		// 	$mentor->join('seguridad.usuario', 'rol_usuario.user_id', '=', 'usuario.codigo_usuario');
		// 	$mentor->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

		// 	$mentor->where('usuario_institucion.numero_acompanamientos', '>', 0);
		// 	$mentor->orderBy('usuario_institucion.numero_acompanamientos', 'desc');
		// 	$mentor->limit(15);
		// 	$arrayMentor = $mentor->pluck('numeroacompanamientos', 'nombre_usuario')->toArray();

    //   if(!empty($arrayMentor)){
    //     // array top mentores
    //     $newData['topmentores'] = [
    //       'name' => 'Top mentores',
    //       'type' => 'bar',
    //       'data' => $arrayMentor,
    //       'colors' => [
    //         '#CA1919'
    //       ]
    //     ];
    //   }


    //   // array discusiones
    //   $newData['discusiones'] = [
    //     'name' => 'Discusiones',
    //     'type' => 'bar',
    //     'data' => [
    //       transtp('dashboard.discussions.articles') => $data->numero_discusiones_articulos,
    //       transtp('dashboard.discussions.courses') => $data->numero_discusiones_cursos,
    //       transtp('dashboard.discussions.forums') => $data->numero_discusiones_foros,
    //       transtp('dashboard.discussions.programas') => $data->numero_discusiones_convocatorias
    //     ],
    //     'colors' => ['#50198B']
    //   ];




    //   // recursos asignados por llave ($)
    //   $voucher = DetalleVoucher::query();
    //   $voucher->select(DB::raw("trim(estado.nombre_estado) as nombre_estado_llave"),
    //   DB::raw("SUM(voucher.valor_voucher) recursosllaves" )
    //   );
    //   $voucher->join('core.voucher', function($join){
    //   $join->on('voucher.codigo_voucher', '=', 'detalle_voucher.codigo_voucher')
    //   ->where('voucher.codigo_institucion', '=', session('institution')->codigo_institucion);
    //   });
    //   $voucher->join('core.estado', 'estado.codigo_estado', '=', 'detalle_voucher.codigo_estado');
    //   $voucher->whereIn('detalle_voucher.codigo_estado', [Estado::getState('active'), Estado::getState('pending')]);
    //   $voucher->orderBy('estado.nombre_estado');
    //   $voucher->groupBy('estado.codigo_estado');

    //   $voucher->limit(2);
    //   $arrayData = [];
    //   $arrayData = $voucher->pluck('recursosllaves', 'nombre_estado_llave')->toArray();

    //   if(!empty($arrayData)){

    //       // array llaves asignadas
    //       $newData['recursosllavesasignadas'] = [
    //         'name' => 'Recursos Asignados a Llaves ($)',
    //         'type' => 'bar',
    //         'data' => $arrayData,
    //         'colors' => ['#50198B']
    //       ];
    //   }

    //   // top llaves ciudades
    //   $voucher = DetalleVoucher::query();
    //   $voucher->select('nombre_ciudad',
    //     DB::raw("COUNT(codigo_detalle_voucher) numerollaves")
    //   );
    //   $voucher->join('core.registro_fase_usuario as rfu', 'rfu.codigo_registro_fase_usuario', '=', 'detalle_voucher.codigo_registro_fase_usuario');
    //   $voucher->join('core.registro_convocatoria as rc', 'rc.codigo_registro_convocatoria', '=', 'rfu.codigo_registro_convocatoria');
    //   $voucher->join('core.convocatoria', function($join){
    //     $join->on('convocatoria.codigo_convocatoria', '=', 'rc.codigo_convocatoria')
    //     ->where('convocatoria.codigo_institucion', '=', session('institution')->codigo_institucion);
    //   });
    //   $voucher->join('core.usuario_encuesta as ue', 'ue.codigo_usuario_encuesta', '=', 'rc.codigo_usuario_encuesta');

    //   $voucher->join('core.respuesta_encuesta as re', function($join) use($data){
    //         $join->on('re.codigo_usuario_encuesta', '=', 'ue.codigo_usuario_encuesta')
    //           ->where('re.codigo_pregunta_encuesta', '=', 1228);
    //       });

    //   $voucher->join('core.ciudad', function($join) use($data){
    //     $join->on('ciudad.codigo_ciudad', '=', DB::raw('re.texto_respuesta_encuesta::integer') );
    //   });
    //   $voucher->orderBy( DB::raw("COUNT(codigo_detalle_voucher)"), 'desc');
    //   $voucher->groupBy('ciudad.nombre_ciudad');
    //   $voucher->having(DB::raw("COUNT(codigo_detalle_voucher)"), '>', 0);

    //   $voucher->limit(10);

    //   $arrayData = $voucher->pluck('numerollaves', 'nombre_ciudad')->toArray();
    //   if(!empty($arrayData)){
    //       // array llaves ciudades
    //     $newData['topllavesciudad'] = [
    //       'name' => 'Llaves asignadas / Ciudades',
    //       'type' => 'bar',
    //       'data' => $arrayData,
    //       'colors' => [
    //         '#2b90d9'
    //       ]
    //     ];
    //   }

    //   // top llaves departamentos
    //   $voucher = DetalleVoucher::query();
    //   $voucher->select("distrito_ciudad",
    //     DB::raw("COUNT(codigo_detalle_voucher) numerollaves")
    //   );
    //   $voucher->join('core.registro_fase_usuario as rfu', 'rfu.codigo_registro_fase_usuario', '=', 'detalle_voucher.codigo_registro_fase_usuario');
    //   $voucher->join('core.registro_convocatoria as rc', 'rc.codigo_registro_convocatoria', '=', 'rfu.codigo_registro_convocatoria');
    //   $voucher->join('core.convocatoria', function($join){
    //     $join->on('convocatoria.codigo_convocatoria', '=', 'rc.codigo_convocatoria')
    //     ->where('convocatoria.codigo_institucion', '=', session('institution')->codigo_institucion);
    //   });
    //   $voucher->join('core.usuario_encuesta as ue', 'ue.codigo_usuario_encuesta', '=', 'rc.codigo_usuario_encuesta');

    //   $voucher->join('core.respuesta_encuesta as re', function($join) use($data){
    //         $join->on('re.codigo_usuario_encuesta', '=', 'ue.codigo_usuario_encuesta')
    //           ->where('re.codigo_pregunta_encuesta', '=', 1228);
    //       });

    //   $voucher->join('core.ciudad', function($join) use($data){
    //     $join->on('ciudad.codigo_ciudad', '=', DB::raw('re.texto_respuesta_encuesta::integer') );
    //   });
    //   $voucher->orderBy( DB::raw("COUNT(codigo_detalle_voucher)"), 'desc');
    //   $voucher->groupBy('ciudad.distrito_ciudad');
    //   $voucher->having(DB::raw("COUNT(codigo_detalle_voucher)"), '>', 0);

    //   $voucher->limit(10);

    //   $arrayData = $voucher->pluck('numerollaves', 'distrito_ciudad')->toArray();
    //   if(!empty($arrayData)){
    //       // array llaves departamentos
    //     $newData['topllavesdepartamentos'] = [
    //       'name' => 'Llaves asignadas / Departamentos',
    //       'type' => 'bar',
    //       'data' => $arrayData,
    //       'colors' => [
    //         '#2b90d9'
    //       ]
    //     ];
    //   }


    //   // top llaves categorias proyectos
    //   $voucher = DetalleVoucher::query();
    //   $voucher->select("cp.codigo_categoria_proyecto as codigo_categoria_proyecto",
    //     DB::raw("SUBSTRING(trim(cp.nombre_categoria_proyecto), 0, 25) as nombre_categoria_proyecto"),
    //     DB::raw("COUNT(codigo_detalle_voucher) numerollaves")
    //   );
    //   $voucher->join('core.registro_fase_usuario as rfu', 'rfu.codigo_registro_fase_usuario', '=', 'detalle_voucher.codigo_registro_fase_usuario');

    //   $voucher->join('seguridad.usuario as ue', 'ue.codigo_usuario', '=', 'rfu.codigo_usuario');

    //   $voucher->join('core.usuario_institucion as uei', function($join){
    //     $join->on('uei.codigo_usuario', '=', 'ue.codigo_usuario')
    //     ->where('uei.codigo_institucion', '=', session('institution')->codigo_institucion);
    //   });

    //   $voucher->join('core.dato_entidad as de', 'de.codigo_usuario_institucion', '=', 'uei.codigo_usuario_institucion');

    //   $voucher->join('core.categoria_proyecto as cp', function($join) {
    //     $join->on('cp.codigo_categoria_proyecto', '=', 'de.codigo_categoria_proyecto')
    //     ->where('cp.codigo_institucion', session('institution')->codigo_institucion);
    //   });
    //   $voucher->orderBy( DB::raw("COUNT(codigo_detalle_voucher)"), 'desc');
    //   $voucher->groupBy('cp.codigo_categoria_proyecto');
    //   $voucher->having(DB::raw("COUNT(codigo_detalle_voucher)"), '>', 0);

    //   $voucher->limit(10);
    //   $arrayData = [];
    //   $arrayData = $voucher->pluck('numerollaves', 'nombre_categoria_proyecto')->toArray();

    //   if(!empty($arrayData)){
    //       // array llaves categorias proyecto
    //     $newData['topllavescategoriasproyecto'] = [
    //       'name' => 'Llaves asignadas / Sectores',
    //       'type' => 'bar',
    //       'data' => $arrayData,
    //       'colors' => [
    //         '#2b90d9'
    //       ]
    //     ];
    //   }

  // }
		return $newData;
	}
}
