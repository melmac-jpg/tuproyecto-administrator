<?php

namespace App\Console\Commands\Redcoomeva;

use Illuminate\Console\Command;

use Artisaninweb\SoapWrapper\SoapWrapper;

use App\Models\Seguridad\Usuario, App\Models\Core\Estado;

class SyncMembership extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'redcoomeva:syncmembership';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Validar el estado de asociado de los usuarios';

    /**
     * The soap wrapper instance.
     *
     * @var SoapWrapper
     */
    protected $soapWrapper;
      
    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct(SoapWrapper $soapWrapper)
    {
        parent::__construct();

        $this->soapWrapper = $soapWrapper;
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
        // Buscando usuarios
        $this->info("Buscando usuarios en datosAsociadoVida.");
        
        $query = Usuario::query();
        // User institution
        $query->join('core.usuario_institucion', function($join) {
            $join->on('usuario_institucion.codigo_usuario', '=', 'usuario.codigo_usuario')
                ->where('usuario_institucion.codigo_institucion', '=', 29)
                ->where('usuario_institucion.codigo_estado', '=', Estado::getState('active'));
        });
        $query->whereNotIn('usuario.codigo_usuario', [82730, 82737]);
        $query->whereNotNull('usuario.identificacion_usuario');
        $query->orderBy('usuario.codigo_usuario', 'asc');
        $users = $query->get();

        foreach ($users as $user) {
            $this->info("Usuario -> $user->codigo_usuario");
            $context = stream_context_create([
                // set some SSL/TLS specific options
                'ssl' => [
                    'verify_peer' => false,
                    'verify_peer_name' => false,
                    'allow_self_signed' => true
                ]
            ]);
            $this->soapWrapper->add('RedCoomeva', function ($service) use($context) {
                $service->wsdl('https://secure.coomeva.com.co/WsAsociado/services/datosAsociadoVida?wsdl')
                ->options([ 'stream_context' => $context ]);
            });

            // Without classmap
            $soapResponse = $this->soapWrapper->call('RedCoomeva.consultarAsociadoVida', [
                'identificacion' => $user->identificacion_usuario,
                'tipDocumento' => $user->tipo_identificacion_usuario
            ]);

            if($soapResponse->codRetornoWS) {
                if(isset($soapResponse->estado) && in_array($soapResponse->estado, [10, 11])) {
                    if(!$user->hasRole('asociado')) {
                        $user->attachRole(39);
                        $this->error("Adiciono");
                    }   
                }else{
                    if($user->hasRole('asociado')) { 
                        $user->detachRole(39);    
                        $this->error("QUito");
                    }  
                }
            }
        }
    }
}
