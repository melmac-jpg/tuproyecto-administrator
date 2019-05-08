<?php

namespace  App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use Config, App, AWS, Validator;

class AdjuntoConvocatoria extends Model
{
	protected $table = 'core.adjunto_convocatoria';

	public $timestamps = false;

	public $incrementing = false;

	protected $fillable = ['codigo_convocatoria', 'codigo_adjunto', 'codigo_estado'];

}
