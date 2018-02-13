<?php

namespace App\Console\Commands\Innpulsa;

use Illuminate\Console\Command;

use App\Models\Param\Institucion, App\Models\Seguridad\Usuario;

use Log, Storage, Excel;

class ReportReto3 extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'innpulsa:reto3 {user}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Reporte emprendimientos reto 3 Aldea iNNpulsa';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
        try {
            $user = Usuario::find($this->argument('user'));
            if(!$user instanceof Usuario) {
                throw new \Exception("Error recuperando usuario {$this->argument('user')}.");
            }

            // Prepare file
            $filename = sprintf('%s_%s.xls', 'reporte_unico', date('YmdHms'));
            $filepath = sprintf('reports/%s/%s/%s', Institucion::institution('innpulsa'), $user->codigo_usuario, $filename);
            
            $file = Excel::create($filename, function($excel) {
                $excel->sheet('Reporte reto 3', function($sheet) {
                    $sheet->setAllBorders('thin');

                    // One level titles
                    $sheet->appendRow([
                        'TRANSVERSAL','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','RETO 2 - RETO 3','','','','','RETO 3','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','','',''
                    ]);

                    $sheet->mergeCells('A1:AR1');
                    $sheet->mergeCells('AS1:AW1');
                    $sheet->mergeCells('AX1:CH1');

                    $sheet->cells('A1:AR1', function($cells) {
                        $cells->setBackground('#A9F5F2');
                        $cells->setAlignment('center');
                    });

                    $sheet->cells('AS1:BG1', function($cells) {
                        $cells->setBackground('#F5D0A9');
                        $cells->setAlignment('center');
                    });

                    $sheet->cells('AX1:CH1', function($cells) {
                        $cells->setBackground('#9FF781');
                        $cells->setAlignment('center');
                    });

                    // Two level titles
                    $sheet->appendRow([
                        'Código Secuencial',
                        'Fecha de Postulación/Registro',
                        'Tienes empresa legalmente constituida (SI/NO)',
                        'Tipo de Postulación (Persona Natural / Persona Jurídica) Proyecto-Empresa',
                        'Nombre proyecto/Empresa',
                        'Emprendedor (No tiene empresa legalmente constituida)',
                        '','','','','','','','','','','','','',
                        'Persona Jurídica',
                        '','','','','','','','','','','','','','','','','','','','','',
                        'CIIU',
                        'Actividad Económica',
                        'Sector Económico o Industria',
                        // RETO 2 - RETO 3
                        'Valor de la Llave en Números',
                        'Valor de la Llave en Letras',
                        'Categoría de Servicio  1',
                        'Categoría de Servicio  2',
                        'Categoría de Servicio  3',
                        // RETO 4
                        'EMPRESARIO','','','','','','',
                        'EMPRESARIO Y ASESOR','','','','','','','','','','','','','','','','','','','','','',
                        'ASESOR DE SERVICIO','','','','','','',''
                    ]);
                    $sheet->mergeCells('F2:S2');
                    $sheet->mergeCells('T2:AO2');
                    $sheet->mergeCells('AX2:BD2');
                    $sheet->mergeCells('BE2:BZ2');
                    $sheet->mergeCells('CA2:CH2');

                    $sheet->cells('A2:AR2', function($cells) {
                        $cells->setBackground('#A9F5F2');
                        $cells->setAlignment('center');
                    });

                    $sheet->cells('AS2:AW2', function($cells) {
                        $cells->setBackground('#F5D0A9');
                        $cells->setAlignment('center');
                    });

                    $sheet->cells('AX2:CH2', function($cells) {
                        $cells->setBackground('#9FF781');
                        $cells->setAlignment('center');
                    });

                    // Three level titles
                    $sheet->appendRow([
                        '','','','','',
                        'Género',
                        'Nombres',
                        'Primer Apellido',
                        'Segundo Apellido',
                        'Tipo de Documento',
                        'No. Identificación',
                        'Lugar de Expedición',
                        'Número de Teléfono',
                        'Número de Celular',
                        'Correo Electrónico',
                        'Ciudad de Residencia',
                        'Departamento',
                        'Dirección de Correspondencia',
                        'Código Postal',
                        // Datos de Representante Legal
                        'Datos de Representante Legal',
                        '','','','','','','','','','','',
                        'Datos de Contacto','','','','','','','',
                        'NIT',
                        'Razón Social','','','','','','','','',
                        'Vinculación de Clientes','','','','','','',
                        'Acuerdos de Negociación','','','','','','','','','','','','','','','','','','','','','',
                        'PAGO DEL SERVICIO','','','','','','',''
                    ]);
                    $sheet->mergeCells('T3:AE3');
                    $sheet->mergeCells('AF3:AM3');
                    $sheet->mergeCells('AX3:BD3');
                    $sheet->mergeCells('BE3:BZ3');
                    $sheet->mergeCells('CA3:CH3');

                    $sheet->cells('F3:AR3', function($cells) {
                        $cells->setBackground('#A9F5F2');
                        $cells->setAlignment('center');
                    });

                    $sheet->cells('AX3:CH3', function($cells) {
                        $cells->setBackground('#9FF781');
                        $cells->setAlignment('center');
                    });

                    // Headers
                    $sheet->appendRow([
                        '','','','','','','','','','','','','','','','','','','',
                        'Género',
                        'Nombres Completos',
                        'Apellidos Completos',
                        'Tipo de Documento',
                        'No. Identificación',
                        'Lugar de Expedición',
                        'Número de Teléfono',
                        'Número de Celular',
                        'Correo Electrónico',
                        'Ciudad de Residencia',
                        'Departamento',
                        'Dirección de Domicilio',
                        'Nombres',
                        'Primer Apellido',
                        'Segundo Apellido',
                        'Número de Teléfono',
                        'Número Celular',
                        'Correo Electrónico',
                        'Dirección de Correspondencia',
                        'Codigo Postal',
                        '','','','','',
                        // RETO 2 - RETO 3
                        '','','','','',
                        // RETO 3 - RETO 4
                        'Certificado de Existencia y Representación Legal (CERL)',
                        'Régistro Único Tributario (RUT)',
                        'Cédula de Representante Legal',
                        'Certificación de Aportes de Seguridad Social',
                        'Fecha Consulta Centinela',
                        'Resultados Centinela',
                        'Fecha de Aceptación Carta de Compromiso',
                        'Número del contrato proveedor',
                        'Nombre del proveedor',
                        'Fecha de legalización del contrato',
                        'Fecha de terminación del contrato',
                        'Categoría de servicio',
                        'Subcategoría',
                        'Nombre del Servicio',
                        'Fecha inicio de actividades',
                        'Fecha de finalización del acuerdo',
                        'Duración del Servicio (Meses)',
                        'Valor Final del Servcio',
                        'Aporte Unidad',
                        'Aporte Empresario',
                        'Equipo para la prestación del servicio',
                        'Fecha de Aceptación condiciones del acuerdo Asesor',
                        'Fecha de Aceptación condiciones del acuerdo Empresario',
                        'Fecha de Aceptación condiciones del acuerdo iNNpulsa',
                        'Valor Total de los Acuerdos por empresa',
                        'Diferencia en valor respecto a llave otorgada',
                        'Estado Acuerdo',
                        'Estado de llave de acceso',
                        'Responsable proceso de negociación',
                        'Estado entregables enviados por el Asesor',
                        'Calificación Empresario a Asesor',
                        'Calificación Asesor a Empresario',
                        'Fecha Radicación Factura',
                        'Número de Factura o Cuenta de cobro',
                        'Acta de aprobación factura',
                        'Fecha de Aprobación factura',
                        'Valor final pagado'
                    ]);

                    $sheet->cells('T4:AM4', function($cells) {
                        $cells->setBackground('#A9F5F2');
                        $cells->setAlignment('center');
                    });

                    $sheet->cells('AX4:CH4', function($cells) {
                        $cells->setBackground('#9FF781');
                        $cells->setAlignment('center');
                    });

                    $sheet->setMergeColumn([ 'columns' => ['A','B','C','D','E','AP','AQ','AR','AS','AT','AU','AV','AW'], 'rows' => [ [2,4] ] ]);
                    $sheet->setMergeColumn([ 'columns' => ['F','G','H','I','J','K','L','M','N','O','P','Q','R','S','AN','AO'], 'rows' => [ [3,4] ] ]);
                });
            // })->string('xls');
            })->export('xls');

            // // Store file to s3
            // Storage::put($filepath, $file, 'public');

            // // File valid
            // if(!Storage::has($filepath)) {
            //     throw new \Exception("Error recuperando xls reporte reto 3 File($filepath).");
            // }

            // dd('Todo OK');
        }catch(\Exception $e){
            Log::error(sprintf('%s:%s', 'Reto3Controller:store', $e->getMessage()));
            abort(500);
        }
    }
}
