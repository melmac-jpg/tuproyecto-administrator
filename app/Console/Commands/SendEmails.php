<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Seguridad\Usuario;

class SendEmails extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'emails:send';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description test';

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
        $user = Usuario::find(233025);
        // echo "Hola $user->nombre_usuario \n";
        if($user instanceof Usuario){
            $user->codigo_estado = 8;
            $user->save();
        }        
        exit();        
    }
}
