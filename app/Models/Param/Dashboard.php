<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

use DB;

use App\Models\Core\Estado, App\Models\Core\EtapaProyecto, App\Models\Core\ClaseEmprendimiento, App\Models\Seguridad\RolUsuario, App\Models\Seguridad\Rol, App\Models\Seguridad\Usuario;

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
		$query = Dashboard::query();
		$query->where('dashboard.codigo_institucion', session('institution')->codigo_institucion);
		$data = $query->first();

		if(!is_null($data)){
			// array eventos
			$newData['eventos'] = [
				'name' => 'Eventos',
				'type' => 'pie',
				'data' => [
					transtp('dashboard.events.course') => $data->eventos_curso,
					transtp('dashboard.events.expired') => $data->eventos_vencidos
				],
				'colors' => [
					'#272275', '#6C181E'
				]
			];

			// array convocatorias
			$newData['convocatorias'] = [
				'name' => 'Convocatorias',
				'type' => 'pie',
				'data' => [
					transtp('dashboard.programs.open') => $data->convocatorias_abiertas,
					transtp('dashboard.programs.closed') => $data->convocatorias_cerradas
				],
				'colors' => [
					'#3B9B88', '#CA1919'
				]
			];

			// array articulos
			$newData['articulos'] = [
				'name' => 'Artículos',
				'type' => 'pie',
				'data' => [
					transtp('dashboard.articles.approved') => $data->articulos_aprobados,
					transtp('dashboard.articles.rejected') => $data->articulos_rechazados
				],
				'colors' => ['#2A611C', '#2D6362']
			];

			// etapa proyecto
			$projectStage = EtapaProyecto::query();
			$projectStage->where('codigo_institucion', $data->codigo_institucion);
			$projectStage->where('codigo_estado', Estado::getState('active'));
			$arrayProjectStage = $projectStage->pluck('numero_registro_etapa_proyecto', 'nombre_etapa_proyecto')->toArray();

			// array etapa proyecto
			$newData['etapaproyecto'] = [
				'name' => 'Etapa proyecto',
				'type' => 'pie',
				'data' => $arrayProjectStage
			];

			// clases entidad
			$entrepreneurshipClass = ClaseEmprendimiento::query();
			$entrepreneurshipClass->join('core.clase_emprendimiento_insti', function($join) use($data){
				$join->on('clase_emprendimiento.codigo_clase_emprendimiento', '=', 'clase_emprendimiento_insti.codigo_clase_emprendimiento')
					->where('clase_emprendimiento_insti.codigo_institucion', '=', $data->codigo_institucion)
					->where('clase_emprendimiento_insti.codigo_estado', '=', Estado::getState('active'));
			});
			$arrayEntrePreneur = $entrepreneurshipClass->pluck('numero_registro_clase_emprendimiento', 'nombre_clase_emprendimiento')->toArray();

			// array clases entidad
			$newData['claseentidad'] = [
				'name' => 'Clase entidad',
				'type' => 'pie',
				'data' => $arrayEntrePreneur
			];

			// top mentores
			$mentor = RolUsuario::query();
			$mentor->select('usuario_institucion.numero_acompanamientos AS numeroacompanamientos',
				DB::raw("initcap(CASE WHEN usuario.tipo_usuario = ".Usuario::typeUser('person')." THEN ( (COALESCE(usuario.nombre_usuario, '') || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '')) ) ELSE usuario.nombre_usuario END) AS nombre_usuario")
			);
			$mentor->join('core.usuario_institucion', function($join) use($data){
				$join->on('rol_usuario.user_id', '=', 'usuario_institucion.codigo_usuario')
					->where('rol_usuario.codigo_institucion', '=', $data->codigo_institucion)
					->where('rol_usuario.role_id', '=', Rol::getRol('mentor'));
			});
			$mentor->join('seguridad.usuario', 'rol_usuario.user_id', '=', 'usuario.codigo_usuario');
			$mentor->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

			$mentor->where('usuario_institucion.numero_acompanamientos', '!=', 0);
			$mentor->orderBy('usuario_institucion.numero_acompanamientos', 'desc');
			$mentor->limit(15);

			$arrayMentor = $mentor->pluck('numeroacompanamientos', 'nombre_usuario')->toArray();

			// array top mentores
			$newData['topmentores'] = [
				'name' => 'Top mentores',
				'type' => 'bar',
				'data' => $arrayMentor,
				'colors' => [
					'#CA1919'
				]
			];
		}
		return $newData;
	}
}
