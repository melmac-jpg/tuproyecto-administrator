<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use TuProyecto;

use Lang, Log, Input, URL, File, Image;

// use App\Adjunto;

class FileController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        // 
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }

    /**
     * Temporary resource.
     *
     * @return Response
     */
    public function temp(Request $request)
    {
        if ($request->ajax()) {
            if ($request->hasFile('file'))
            {
                try {
                    $destinationPath = public_path().'/temp';

                    $file = Input::file('file');
                    $fileName = rand().'.'.$file->getClientOriginalExtension();
                    $mimeType = $file->getMimeType();

                    list($width, $height) = getimagesize($file->getRealPath());

                    $file->move($destinationPath, $fileName);
                    $file_path = sprintf('%s/temp/%s', URL::to('/'), $fileName);

                    return response()->json(['success' => true, 'file_name' => $fileName, 'file_path' => $file_path, 'file_type' => $mimeType,
                        'file_width' => $width, 'file_height' => $height]);
                } catch (\Exception $e) {
                    Log::error($e->getMessage());
                    return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
                }
            }
            return response()->json(['success' => false, 'errors' => Lang::get('app.exception')]);
        }
        abort(404);
    }
}
