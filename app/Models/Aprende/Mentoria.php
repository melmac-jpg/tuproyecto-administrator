<?php
namespace App\Models\Aprende;

use Illuminate\Database\Eloquent\Model;

// use App\Models, App\Rol, App\Evento, App\Encuesta;

// use TuProyecto;

// use DB, Input, Auth, Log, Artisan, Config, Validator, Lang, URL, SendEmail;

class Mentoria extends Model {
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
	protected $table = 'aprende.mentoria';

	protected $primaryKey = 'codigo_mentoria';

	public $timestamps = false;

    /**
	 * Defining Relations
	*/
	public function usuario()
    {
        return $this->hasOne('App\Usuario','codigo_usuario','codigo_usuario');
    }

	public function mentor()
    {
        return $this->hasOne('App\Usuario','codigo_usuario','seg_codigo_usuario');
	}

    public function estado()
    {
        return $this->hasOne('App\Estado','codigo_estado','codigo_estado');
    }

   	public function objetivos()
    {
        return $this->hasMany('App\ObjetivoMentoria', 'codigo_mentoria', 'codigo_mentoria');
    }

    public function usuarioInstitucion(){
      return $this->hasOne('App\UsuarioInstitucion', 'usuario_institucion', 'usuario_institucion');
    }
}
