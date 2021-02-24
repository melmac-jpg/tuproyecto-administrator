<?php

namespace App\Console\Commands\Proyectos;

use Illuminate\Console\Command;

class ReportProyect extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'report:proyect {user}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Report To Proyects';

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
        } catch (\Exception $e) {
            \Log::error(sprintf('%s:%s', 'ReportProyect:Command', $e->getMessage()));
			abort(500);
        }
    }
}
