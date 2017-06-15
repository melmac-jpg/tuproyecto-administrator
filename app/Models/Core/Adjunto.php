<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Config, App, AWS;

class Adjunto extends Model
{
	/**
	 * The database table used by the model.
	 *
	 * @var string
	 */
    protected $table = 'core.adjunto';

   	protected $primaryKey = 'codigo_adjunto';

   	public $timestamps = false;

	/**
	* Upload resource to S3.
	*
	* @param  file  $file
	* @return Response
	*/
	public static function upload($file_path, $file_name, $type)
	{
		if($file_path && $type) {
			try {
				$type = ($type == 'image') ? 'images' : 'documents';
				$s3 = AWS::createClient('s3');

				// Dynamic bucket
				$bucket = 'static.tuproyecto.com';
				dd($s3->doesBucketExist($bucket));

				if(!$s3->doesBucketExist($bucket)) {
				    $s3->createBucket(['Bucket' => $bucket]);
				}
				$key = sprintf('%s/%d/%d/%s', $type, date('Y'), date('m'), $file_name);

				// Upload file to S3
				$result = $s3->putObject([
			        'Bucket' =>  $bucket,
			        'Key'    =>  $key,
			        'Body'   =>  fopen($file_path, 'rb'),
			        'ACL'    => 'public-read'
			    ]);

   				$response = new \stdClass();
				$response->success = true;
				$response->file_path = sprintf('http://%s/%s', $bucket, $key);
				return $response;
			} catch (\Exception $e) {
				throw new \Exception($e->getMessage());
			}
		}
		throw new \Exception('file is undefined');
	}
}
