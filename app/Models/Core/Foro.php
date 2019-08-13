<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use DB, Input, Auth, Validator, Lang, Log;

class Foro extends Model {

  /**
   * The database table used by the model.
   *
   * @var string
   */
  protected $table = 'core.foro';

  protected $primaryKey = 'codigo_foro';

  public $timestamps = false;

  protected $fillable = ['titulo_foro', 'descripcion_foro', 'codigo_categoria_foro'];




  /**
   * Defining Relations
   */

  public function usuario()
  {
    return $this->hasOne('App\Models\Seguridad\Usuario','codigo_usuario','codigo_usuario');
  }

  public function categoria()
  {
    return $this->hasOne('App\Models\Core\CategoriaForo','codigo_categoria_foro','codigo_categoria_foro');
  }

  public function tags()
  {
    return $this->belongsToMany('App\Models\Core\Tag', 'core.tag_foro', 'codigo_foro', 'codigo_tag');
  }

  public function institucion()
  {
    return $this->belongsTo('App\Models\Core\ForoInstitucion', 'codigo_foro', 'codigo_foro')
      ->where('codigo_institucion', RegistroSesion::getInstitution())
      ->where('codigo_estado', Estado::getState('active'));
  }
}
