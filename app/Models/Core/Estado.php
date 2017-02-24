<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;
use Validator, Input, Auth, DB, Lang, App, URL, Request, Cache;

class Estado extends Model
{
    protected $table = 'core.estado';

    protected $primaryKey = 'codigo_estado';

    public static function getState($state) {
    	switch ($state) :
		    case 'progress': return 1;
		    case 'review': return 2;
		    case 'cancelled': return 3;
		    case 'live': return 4;
		    case 'correction': return 5;
		    case 'confirm': return 6;
		    case 'confirmed': return 7;
		    case 'active': return 8;
		    case 'inactive': return 9;
		    case 'feedback': return 10;
		    case 'complete': return 11;
 		    case 'qualified': return 12;
 		    case 'removed': return 13;
 		    case 'pending': return 14;
 		    case 'evaluated': return 15;
 		    case 'closed': return 16;
 		    case 'locked': return 17;
            case 'pendinginstitution': return 18;
            case 'preinscription': return 19;
            case 'notified': return 20;
 		    case 'forward': return 21;
            case 'offer': return 22;
			default: return 'Not state identified';
		endswitch;
    }

    public static function getStatelist()
    {
        $cache = sprintf('_%s_%s', 'state_list', session('institution')->codigo_institucion);
        if (Cache::has($cache)) {
            return Cache::get($cache);    
        }
        return Cache::rememberForever($cache, function() {
            $query = Estado::query();
            $query->select('codigo_estado', 'nombre_estado');
            $query->whereIn('codigo_estado', ['2','3','6','7','8','9','11','12','13','14']);
            $query->orderby('nombre_estado','asc');
            return $query->get();
        });
    }

    public static function getStateAgreement()
    {
        $cache = sprintf('_%s_%s', 'state_list_agreement', session('institution')->codigo_institucion);
        if (Cache::has($cache)) {
            return Cache::get($cache);    
        }
        return Cache::rememberForever($cache, function() {
            $query = Estado::query();
            $query->select('codigo_estado', 'nombre_estado');
            $query->whereIn('codigo_estado', ['6','7','8']);
            $query->orderby('nombre_estado','asc');
            return $query->get();
        });
    }

    public static function getStatePurchase()
    {
        $cache = sprintf('_%s_%s', 'state_list_purchase', session('institution')->codigo_institucion);
        if (Cache::has($cache)) {
            return Cache::get($cache);    
        }
        return Cache::rememberForever($cache, function() {
            $query = Estado::query();
            $query->select('codigo_estado', 'nombre_estado');
            $query->whereIn('codigo_estado', ['3','6','7','13','14']);
            $query->orderby('nombre_estado','asc');
            return $query->get();
        });
    }
}
