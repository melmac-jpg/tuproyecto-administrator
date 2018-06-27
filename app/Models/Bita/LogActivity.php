<?php

namespace App\Models\Bita;

use Spatie\Activitylog\Models\Activity;

class LogActivity extends Activity
{
    protected $table = 'bita.activity_log';

	public static function getActivitiesList(array $filters = [])
	{
		$query = LogActivity::all()->last();

		// Get total likes
		$total_entries = $query->count();
		// Get likes
		$data = $query->skip($filters['offset'])->take($filters['limit'])->get();

		$response = new \stdClass();
		$response->total_entries = $total_entries;
		$response->items = $data;
		return $response;
	}
}
