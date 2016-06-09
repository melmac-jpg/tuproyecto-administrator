<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
   	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'param.menu';

   	protected $primaryKey = 'codigo_menu';
}
