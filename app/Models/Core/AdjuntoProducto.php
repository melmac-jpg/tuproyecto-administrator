<?php

namespace  App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use Config, App, AWS, Validator;
use TuProyecto;

class AdjuntoProducto extends Model
{
	protected $table = 'core.adjunto_producto';

	public $timestamps = false;

	public $incrementing = false;

	protected $fillable = ['codigo_producto', 'codigo_adjunto', 'codigo_estado'];

}
