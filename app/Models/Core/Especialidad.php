<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Cache;

class Especialidad extends Model
{
  /**
   * The database table used by the model.
   *
   * @var string
   */
  protected $table = 'core.especialidad';

  protected $primaryKey = 'codigo_especialidad';

  public $timestamps = false;

  public static function getType($type)
  {
    switch ($type) :
      case 'user':
        return 1;
      case 'theme':
        return 2;
      default:
        return 'Not type identified';
    endswitch;
  }

  public static function getSpecialty($specialty)
  {
    switch ($specialty) {
      case 'other':
        return 16;
      default:
        return 'Not type user identified';
    }
  }

  public static function getSpecialties($type)
  {
    $query = self::query();
    $query->select('codigo_especialidad', 'nombre_especialidad');
    $query->where('tipo_especialidad', $type);
    $query->orderby('nombre_especialidad', 'asc');
    return $query->get();
  }

  public static function getSpecialtiesList( $other = null )
  {
    $specialties = [];
    $cache = sprintf('_%s_%s', '_get_user_specialties_institution',30);
    if (Cache::has($cache)) {
      $specialties = Cache::get($cache);
    }else{
      $specialties = Cache::rememberForever($cache, function() {
        $query = Especialidad::query();
        $query->select('especialidad.codigo_especialidad', 'nombre_especialidad');
        $query->join('core.especialidad_institucion', function($join){
          $join->on('especialidad.codigo_especialidad', '=', 'especialidad_institucion.codigo_especialidad')
            ->where('especialidad_institucion.codigo_institucion', '=', 30);
        });
        $query->orderby('nombre_especialidad', 'asc');
        return $query->get();
      });
    }

    if( $other == Especialidad::getSpecialty('other') ){
      return $specialties->filter(function ($item) use($other)
      {
        return $item->codigo_especialidad != $other;
      })->pluck('nombre_especialidad', 'codigo_especialidad')->toArray();
    }
    $return = $specialties->pluck('nombre_especialidad', 'codigo_especialidad')->toArray();
    \Log::debug(['query'=>$return]);
    return $return;
  }

}
