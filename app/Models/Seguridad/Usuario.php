<?php

namespace App\Models\Seguridad;

use Illuminate\Auth\Authenticatable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Auth\Passwords\CanResetPassword;
use Illuminate\Contracts\Auth\Authenticatable as AuthenticatableContract;
use Illuminate\Contracts\Auth\CanResetPassword as CanResetPasswordContract;

use Zizaco\Entrust\Traits\EntrustUserTrait;

use DB;

class Usuario extends Model implements AuthenticatableContract, CanResetPasswordContract
{
    use Authenticatable, CanResetPassword, EntrustUserTrait;

    /**
     * The database table used by the model.
     *
     * @var string
     */
	protected $table = 'seguridad.usuario';

    protected $primaryKey = 'codigo_usuario';

    public $timestamps = false;

    /**
     * The attributes excluded from the model's JSON form.
     *
     * @var array
     */
    protected $hidden = ['password', 'remember_token'];

    /**
     * Gender
     *
     * @var array
     */
    public static $gender = [1 => 'Hombre', 2  => 'Mujer'];

    public static function typeUser($type)
    {
        switch ($type) :
            case 'person': return 1;
            case 'entity': return 2;
            default: return 'Not type user identified';
        endswitch;
    }

    public static function getUserByEntity($user_code)
    {
        return Usuario::select(
                'usuario.nombre_usuario as entity_name',
                'usuario.identificacion_usuario as entity_id',
                'usuario.biografia_usuario as entity_description',
                DB::raw("(owner.nombre_usuario || ' ' || persona.primer_apellido_persona || ' ' || persona.segundo_apellido_persona) as user_name"),
                'usuario.codigo_usuario',
                'usuario.nickname_usuario',
                'ciudad.nombre_ciudad',
                'owner.correo_electronico',
                'persona.genero_persona',
                'owner.fecha_nacimiento_usuario',
                'owner.codigo_usuario as owner_id'
            )
            ->join('core.entidad','usuario.codigo_usuario','=','entidad.codigo_usuario')
            ->join('seguridad.usuario as owner','entidad.seg_codigo_usuario','=','owner.codigo_usuario')
            ->join('core.persona','owner.codigo_usuario','=','persona.codigo_usuario')
            ->join('core.ciudad','owner.codigo_ciudad','=','ciudad.codigo_ciudad')
            ->where('usuario.codigo_usuario', '=', $user_code)
            ->first();
    }

    public static function getPersonByUser($user_code)
    {
        return Usuario::select(
                DB::raw("(usuario.nombre_usuario || ' ' || persona.primer_apellido_persona || ' ' || persona.segundo_apellido_persona) as user_fullname"),
                'usuario.codigo_usuario'
            )
            ->join('core.persona','usuario.codigo_usuario','=','persona.codigo_usuario')
            ->where('usuario.codigo_usuario', '=', $user_code)
            ->first();
    }

    public static function getUserMail($email)
    {
        return Usuario::whereRaw("trim(lower(correo_electronico)) = trim(lower('$email'))")
            ->whereRaw("trim(lower(correo_electronico)) != ''")
            ->whereNotNull('correo_electronico')->first();
    }

    /**
     * Many-to-Many relations with Role.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function roles()
    {
        return $this->belongsToMany(config('entrust.role'), config('entrust.role_user_table'), 'user_id', 'role_id')
            ->where('codigo_institucion', '=', session('institution')->codigo_institucion);
    }
}