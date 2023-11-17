<?php
namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReportsExport implements FromArray, WithHeadings
{
    protected $invoices;

    public function __construct(array $headings, array $invoices)
    {
      $this->headings = $headings;
      $this->invoices = $invoices;
    }

    public function headings(): array
    {
      return $this->headings;
    }

    public function array(): array
    {
        return $this->invoices;
    }
}
