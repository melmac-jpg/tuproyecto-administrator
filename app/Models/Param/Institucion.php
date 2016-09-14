<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

use Request, DB;

use App\Models\Core\Estado;

class Institucion extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'param.institucion';

	protected $primaryKey = 'codigo_institucion';

    public static function institution($institution) {
    	switch ($institution) :
		    case 'terpel': return 37;
		    case 'innpulsa': return 51;
		    case 'ecopetrol': return 53;
			default: return 'Not institution identified';
		endswitch;
    }

    public static function getInstitution() {
   		$institution = 51;
		// if (strpos(Request::getHost(), 'redemprendedoresbavaria') !== false) {
			// $institution = 2;
  		// }elseif (strpos(Request::getHost(), 'andidelfuturo') !== false) {
			// return 'andifuturo';
  		// }elseif (strpos(Request::getHost(), 'emprendedoreslafayette') !== false) {
			// return 'hilandoempresa';
  		// }elseif (strpos(Request::getHost(), 'rnai') !== false) {
			// return 'rnai';
  		// }elseif (strpos(Request::getHost(), 'inversionangel') !== false) {
			// return 'rnai';
  		// }elseif (strpos(Request::getHost(), 'seissabana') !== false) {
			// return 'unisabana';
		// }elseif (strpos(Request::getHost(), 'cecar') !== false) {
			// return 'cecar';
		// }elseif (strpos(Request::getHost(), 'fundacionterpel') !== false) {
			// return 'fundacionterpel';
		// }elseif (strpos(Request::getHost(), 'redmentor') !== false) {
			// return 'mentor';
		// }elseif (strpos(Request::getHost(), 'premioalainnovacion') !== false) {
			// return 'premioecopetrol';
		// }
		$institution = self::findOrFail($institution);
		return $institution;
    }

	public function metaTags()
	{
		return (Object) DB::table('param.meta')
			->leftjoin('param.meta_institucion', function($join) {
				$join->on('param.meta.codigo_meta', '=', 'param.meta_institucion.codigo_meta')
					->where('param.meta_institucion.codigo_institucion', '=', $this->codigo_institucion)
					->where('param.meta_institucion.codigo_estado', '=', Estado::getState('active'));
	        })
	     	->select('meta_institucion.valor_meta_institucion', 'meta.nombre_meta')
	   		->lists('valor_meta_institucion', 'nombre_meta');
	}
}
