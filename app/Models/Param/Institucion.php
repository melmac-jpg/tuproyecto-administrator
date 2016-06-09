<?php

namespace App\Models\Param;

use Illuminate\Database\Eloquent\Model;

use Request;

class Institucion extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'param.institucion';

	protected $primaryKey = 'codigo_institucion';

    public static function getInstitution() {
   		$institution = 37;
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
}
