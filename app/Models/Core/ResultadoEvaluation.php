<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

use App\Models\Core\Estado;

use App\Models\Seguridad\Usuario;

class ResultadoEvaluation extends Model
{
    /**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'core.resultado_evaluacion_emprendimiento';

	protected $primaryKey = 'codigo_resultado_evaluacion';

	public $timestamps = false;


	public static function getResultEvaluations($evaluation, $user)
    {
        $results = [];
        $query = ResultadoEvaluation::query();
        $query->select('codigo_resultado_evaluacion', 'comentario_resultado_evaluacion',
 		DB::raw("(CASE usuario.tipo_usuario WHEN ".Usuario::typeUser('person')." THEN usuario.nombre_usuario || ' ' || COALESCE(persona.primer_apellido_persona, '') || ' ' || COALESCE(persona.segundo_apellido_persona, '') ELSE usuario.nombre_usuario END) as nombre_usuario")
        	);

        $query->join('seguridad.usuario', 'resultado_evaluacion_emprendimiento.codigo_usuario', '=', 'usuario.codigo_usuario');

        $query->leftJoin('core.persona', 'usuario.codigo_usuario', '=', 'persona.codigo_usuario');

        $query-> where('resultado_evaluacion_emprendimiento.codigo_evaluacion_emprendimiento', $evaluation);
        $query-> where('resultado_evaluacion_emprendimiento.codigo_estado', Estado::getState('active'));
        $query-> where('resultado_evaluacion_emprendimiento.seg_codigo_usuario', $user);

        // Get posts
		$data = $query->get();
		if(count($data) > 0) {
			foreach ($data as $result) {
				$results[] = ResultadoEvaluation::buildResultEvaluation($result);
			}
		}
		return $results;
    
    }

    /**
	 * Build Ressult Evaluation.
	*/
   	public static function buildResultEvaluation($result)
   	{
		$object = new \stdClass();
		$object->codigo_resultado_evaluacion =  $result->codigo_resultado_evaluacion;
		$object->nombre_usuario =  $result->nombre_usuario;
		$object->comentario_resultado_evaluacion =  $result->comentario_resultado_evaluacion;

		return $object;
   	}
}
