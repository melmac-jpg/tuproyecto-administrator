<?php

namespace App\Exports;

use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReportsExport implements FromView, WithHeadings
{
    protected $headings;
    protected $data;
    protected $cities;
    protected $viewPath;

    public function __construct(array $headings, array $data, array $cities, $viewPath = null)
    {
        $this->headings = $headings;
        $this->data = $data;
        $this->cities = $cities;
        $this->viewPath = $viewPath;
    }

    public function headings(): array
    {
        return $this->headings;
    }

    public function view(): View
    {
        return view($this->viewPath, [
            'headings' => $this->headings,
            'data' => $this->data,
            'cities' => $this->cities,
        ]);
    }
}
