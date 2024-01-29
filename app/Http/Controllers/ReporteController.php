<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Facades\Storage;

use Auth, AWS, Datatables, TuProyecto, Log;

class ReporteController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
      if($request->ajax()){
        $reports = [];
        $s3 = AWS::createClient('s3');

        $results = $s3->ListObjects([
            'Bucket' => env('AWS_BUCKET_NAME', 'static-dev.tuproyecto.com'),
            'Prefix' => 'reports/'.session('institution')->codigo_institucion.'/'.Auth::user()->codigo_usuario
        ]);

        if(!is_null($results['Contents'])){
            foreach ($results['Contents'] as $object) {
                list($folder, $institution, $user, $name_report) = explode("/", $object['Key']);

                $data['key'] = $object['Key'];
                $data['name'] =  $name_report;
                $data['date'] =  date('Y-m-d H:i:s', strtotime($object['LastModified']));
                $data['size'] =  TuProyecto::formatBytes($object['Size']);
                $data['download'] = config('tuproyecto.url_download_aws')."/{$object['Key']}";

                $reports[] = $data;
            }
        }
        dd('aqui');
        return Datatables::of($reports)->make(true);
    }
        return view('reports.general.index');
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {

    }

}
