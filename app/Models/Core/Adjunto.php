<?php

namespace App\Models\Core;

use Illuminate\Database\Eloquent\Model;

use Config, App, AWS, Validator;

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
     * The attributes that are mass assignable.
     *
     * @var array
     */
	protected $fillable = ['codigo_tipo_adjunto', 'direccion_adjunto', 'nombre_adjunto'];

	/**
	* Valid create content.
	*/
	public function isValid($data)
	{
		$rules = [
			'codigo_tipo_adjunto'	=> 'required',
			'direccion_adjunto'		=> 'required',
			'nombre_adjunto'		=> 'required',
		];

		$validator = Validator::make($data, $rules);
		if ($validator->passes()) {
			return true;
		}
		$this->errors = $validator->errors();
		return false;
	}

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

	public static function getAttachments($course_theme)
	{
		$query = Adjunto::query();
		$query->select('tema_curso.codigo_tema_curso','adjunto_tema.codigo_estado', 'adjunto.*');
		$query->join('aprende.adjunto_tema', 'adjunto.codigo_adjunto', '=', 'adjunto_tema.codigo_adjunto');
		$query->join('aprende.tema_curso', 'adjunto_tema.codigo_tema_curso', '=', 'tema_curso.codigo_tema_curso');
		$query->where('tema_curso.codigo_tema_curso', $course_theme);
		return $query->get();
	}
}
