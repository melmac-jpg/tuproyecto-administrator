<?php

namespace App\Console\Commands\Innpulsa;

use Illuminate\Console\Command;

use Log, Storage, Excel, DB;

use App\Models\Core\RegistroConvocatoria;

class CompareScore extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'innpulsa:comparescore';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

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
        Excel::load('unico.xlsx', function($reader) {
            $results = $reader->get()->toArray();
            foreach($results as $resul){
                $aplicacion = trim($resul['aplicacion']);
                $empresaconstituida = trim($resul['empresaconstituida']);
                $score_personeriajuridica = trim($resul['score_personeriajuridica']);
                $score_menos7anos = trim($resul['score_menos7anos']);
                $score_proy_3anos_100m = trim($resul['score_proy_3anos_100m']);
                $score_mas_100 = trim($resul['score_mas_100']);
                $score_equipoemprendedor = trim($resul['score_equipoemprendedor']);
                $score_dedicacion100 = trim($resul['score_dedicacion100']);
                $score_nobuscandotrabajo = trim($resul['score_nobuscandotrabajo']);
                $score_final_1_1 = trim($resul['score_final_1_1']);

                $suma_total = $empresaconstituida+$score_personeriajuridica+$score_menos7anos+$score_proy_3anos_100m+$score_mas_100+$score_equipoemprendedor+$score_dedicacion100+$score_nobuscandotrabajo;
                $diferencia = $suma_total - $score_final_1_1; 
                                
                if($aplicacion != ""){
                    $RegistroConvocatoria = RegistroConvocatoria::where('numero_registro_convocatoria',$aplicacion)->first();
                    if($RegistroConvocatoria instanceof RegistroConvocatoria){
                        $codigo_registro_convocatoria = $RegistroConvocatoria->codigo_registro_convocatoria;
                        $numero_registro_convocatoria = $RegistroConvocatoria->numero_registro_convocatoria;

                        \Log::info("Aplicacion ".$numero_registro_convocatoria." -> ".$codigo_registro_convocatoria." -> ".$diferencia."\n");
                    }                    
                }
                
            }
        });
        \Log::info("Finalizo");
    }
}
