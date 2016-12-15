<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests;
use App\Http\Controllers\Controller;

use Illuminate\Support\Collection as Collection;

use Excel;
use DB, Lang, App, Log, SendEmail, Response, Input;

use App\Models\Core\Producto, App\Models\Core\Estado;

class ProductoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if($request->ajax()) {
            return response()->json(Producto::getDataProducts());
        }
        return view('marketplace.main');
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
     * Export pdf the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function exportar(Request $request)
    {
        
        $query = Producto::query();
        $query->select('producto.*', 'nombre_estado', 'nombre_categoria_producto');

        $query->join('core.producto_institucion', function($join) {
            $join->on('producto.codigo_producto', '=', 'producto_institucion.codigo_producto')
                ->where('producto_institucion.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('producto_institucion.codigo_estado', '=', Estado::getState('active'));
        });

        $query->join('core.categoria_producto_insti', function($join) {
            $join->on('producto.codigo_categoria_prod_insti', '=', 'categoria_producto_insti.codigo_categoria_prod_insti')
                ->where('categoria_producto_insti.codigo_institucion', '=', session('institution')->codigo_institucion)
                ->where('categoria_producto_insti.codigo_estado', '=', Estado::getState('active'));
        });

        $query->join('core.categoria_producto', 'categoria_producto_insti.codigo_categoria_producto', '=', 'categoria_producto.codigo_categoria_producto');


        $query->join('core.estado', 'producto.codigo_estado', '=', 'estado.codigo_estado');

        $query->where('producto.codigo_estado', '=', Estado::getState('active'));


        if($request->has('nombre_producto')) {
            $query->whereRaw("nombre_producto ilike '%".Input::get('nombre_producto')."%'");
        }

        if($request->has('category')){
            $query->where('categoria_producto_insti.codigo_categoria_prod_insti', Input::get('category'));
        }

        if($request->has('estado')){
            $query->where('producto.codigo_estado', Input::get('estado'));
        }
        $productos = $query->get();

        // Prepare header
        $header = [];
        $header[] = 'Número';
        $header[] = 'Producto';
        $header[] = 'Categoria';
        $header[] = 'Estado';

        $item = 1;
        $data = collect([]);
        foreach ($productos as $producto)
        {
            unset($record);
            $record[] = $item;
            $record[] = $producto->nombre_producto;
            $record[] = $producto->nombre_categoria_producto;
            $record[] = $producto->nombre_estado;
            $data[] = $record;

            $item++;
        }

        Excel::create("Productos", function($excel) use($header, $data)
        {
            $excel->sheet('Productos', function($sheet) use($header, $data)
            {
                // Titles
                $sheet->appendRow($header);
                // Auto Filters
                $sheet->setAutoFilter($range = false);
                // Data
                $sheet->rows($data);
            });
        })->export('xlsx');
        
    }
}
