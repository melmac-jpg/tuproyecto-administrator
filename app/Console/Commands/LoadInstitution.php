<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

use Log, Lang, Storage, Excel, DB, SendEmail;

use App\Models\Param\Institucion, 
    App\Models\Param\ItemMenu,
    App\Models\Param\MenuInstitucion,
    App\Models\Param\SubMenuInstitucion;

class LoadInstitution extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'admin:loadinstitution';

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
        $codigo_institucion_i = 57;
        $institucion = Institucion::find($codigo_institucion_i);
        if($institucion instanceof Institucion){
            $codigo_institucion = $institucion->codigo_institucion;
            \Log::info("Institucion ".$codigo_institucion." \n");
            
            $registro_items = array();            
            array_push($registro_items, array("codigo_item_menu" => 24,"tipo" => 1,"orden" => 1,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 25,"tipo" => 1,"orden" => 2,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 26,"tipo" => 1,"orden" => 3,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 27,"tipo" => 1,"orden" => 4,"menu" => 2));

            array_push($registro_items, array("codigo_item_menu" => 10,"tipo" => 2,"orden" => 1,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 30,"tipo" => 2,"orden" => 2,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 35,"tipo" => 2,"orden" => 3,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 12,"tipo" => 2,"orden" => 1,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 29,"tipo" => 2,"orden" => 2,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 31,"tipo" => 2,"orden" => 3,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 22,"tipo" => 2,"orden" => 1,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 28,"tipo" => 2,"orden" => 2,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 32,"tipo" => 2,"orden" => 3,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 11,"tipo" => 2,"orden" => 1,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 36,"tipo" => 2,"orden" => 2,"menu" => 2));
            array_push($registro_items, array("codigo_item_menu" => 23,"tipo" => 2,"orden" => 3,"menu" => 2));

            array_push($registro_items, array("codigo_item_menu" => 51,"tipo" => 1,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 52,"tipo" => 1,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 53,"tipo" => 1,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 54,"tipo" => 1,"orden" => 4,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 56,"tipo" => 1,"orden" => 5,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 60,"tipo" => 1,"orden" => 6,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 85,"tipo" => 1,"orden" => 7,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 87,"tipo" => 1,"orden" => 8,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 86,"tipo" => 1,"orden" => 9,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 58,"tipo" => 1,"orden" => 10,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 55,"tipo" => 1,"orden" => 11,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 97,"tipo" => 1,"orden" => 12,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 59,"tipo" => 1,"orden" => 13,"menu" => 4));

            array_push($registro_items, array("codigo_item_menu" => 61,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 62,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 80,"tipo" => 2,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 81,"tipo" => 2,"orden" => 4,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 63,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 64,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 85,"tipo" => 2,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 84,"tipo" => 2,"orden" => 4,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 66,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 67,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 68,"tipo" => 2,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 69,"tipo" => 2,"orden" => 4,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 96,"tipo" => 2,"orden" => 5,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 70,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 71,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 57,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 73,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 74,"tipo" => 2,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 72,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 89,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 82,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 83,"tipo" => 2,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 88,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 113,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 77,"tipo" => 2,"orden" => 1,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 90,"tipo" => 2,"orden" => 2,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 91,"tipo" => 2,"orden" => 3,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 102,"tipo" => 2,"orden" => 4,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 110,"tipo" => 2,"orden" => 5,"menu" => 4));
            array_push($registro_items, array("codigo_item_menu" => 112,"tipo" => 2,"orden" => 6,"menu" => 4));
            
            foreach($registro_items as $value) {
                $item = $value['codigo_item_menu'];
                $tipo = $value['tipo'];
                $orden = $value['orden'];
                $menu = $value['menu'];

                $menu_institucion = MenuInstitucion::where('codigo_item_menu',$item)->where('codigo_institucion',$codigo_institucion)->where('codigo_menu',$menu)->first();
                if(!$menu_institucion instanceof MenuInstitucion){                                        
                    $nmenu_institucion = new MenuInstitucion;
                    $nmenu_institucion->codigo_institucion = $codigo_institucion;
                    $nmenu_institucion->codigo_menu = $menu;
                    $nmenu_institucion->codigo_estado = 8;
                    $nmenu_institucion->codigo_item_menu = $item;
                    $nmenu_institucion->tipo_menu_institucion = $tipo;
                    $nmenu_institucion->orden_menu_institucion = $orden;
                    $nmenu_institucion->save();
                    $codigo_nmenu_institucion = $nmenu_institucion->codigo_item_menu;
                    \Log::info("Inserto el menu_institucion ".$codigo_nmenu_institucion."\n");
                }
                else{
                    // validar si esta activo y si no lo estaa activar
                }
            }

            $menu_plataforma = array();
            $menu_plataforma ['24'] = array(10,30,35); // Ecosistema
            $menu_plataforma ['25'] = array(12,29,31); // Comunidad
            $menu_plataforma ['26'] = array(22,28,32); // Conocimiento
            $menu_plataforma ['27'] = array(11,36,23); // Acciones

            $menu_administracion = array();
            $menu_administracion ['51'] = array(61, 62, 80, 81); // Seguridad
            $menu_administracion ['52'] = array(63, 64, 65, 84); // Convocatoria
            $menu_administracion ['53'] = array(66, 67, 68, 69, 96); // Marketplace
            $menu_administracion ['54'] = array(70,71); // Mentoria
            $menu_administracion ['56'] = array(57, 73,74); // Comunidad                
            $menu_administracion ['60'] = array(72); // Aprende
            $menu_administracion ['85'] = array(89, 82,83); // entidades        
            $menu_administracion ['87'] = array(88,113); // foros
            // $menu_administracion ['86'] = array(); // formularios
            // $menu_administracion ['58'] = array(); // Eventos
            // $menu_administracion ['55'] = array(); // Contenido
            // $menu_administracion ['97'] = array(); // Notificaciones
            $menu_administracion ['59'] = array(77, 90,91,102,110,112); // Reportes        
            
            foreach($menu_plataforma as $key => $value) {
                $codigo_padre = $key;
                $hijos = $value;                
                $menu_institucion_padre = MenuInstitucion::where('codigo_item_menu',$codigo_padre)->where('codigo_institucion',$codigo_institucion)->where('codigo_menu',2)->first();
                if($menu_institucion_padre instanceof MenuInstitucion){
                    $codigo_menu_institucion_padre = $menu_institucion_padre->codigo_menu_institucion;
                }
                else{
                    // Insero al papa
                    $pmenu_institucion = new MenuInstitucion;
                    $pmenu_institucion->codigo_institucion = $codigo_institucion;
                    $pmenu_institucion->codigo_menu = 2;
                    $pmenu_institucion->codigo_estado = 8;
                    $pmenu_institucion->codigo_item_menu = $codigo_padre;
                    $pmenu_institucion->tipo_menu_institucion = 1;
                    // $pmenu_institucion->orden_menu_institucion = $orden;
                    $pmenu_institucion->save();
                    $codigo_menu_institucion_padre = $pmenu_institucion->codigo_menu_institucion; 
                    \Log::info("Inserto el menu_institucion ".$codigo_menu_institucion_padre."\n");
                }

                foreach($hijos as $hijo){
                    $codigo_hijo = $hijo;
                    $menu_institucion_hijo = MenuInstitucion::where('codigo_item_menu',$codigo_hijo)->where('codigo_institucion',$codigo_institucion)->where('codigo_menu',2)->first();
                    if($menu_institucion_hijo instanceof MenuInstitucion){
                        $codigo_menu_institucion_hijo = $menu_institucion_hijo->codigo_menu_institucion;
                    }else{
                        // Inserto el hijo
                        $hmenu_institucion = new MenuInstitucion;
                        $hmenu_institucion->codigo_institucion = $codigo_institucion;
                        $hmenu_institucion->codigo_menu = 2;
                        $hmenu_institucion->codigo_estado = 8;
                        $hmenu_institucion->codigo_item_menu = $codigo_hijo;
                        $hmenu_institucion->tipo_menu_institucion = 2;
                        // $hmenu_institucion->orden_menu_institucion = $orden;
                        $hmenu_institucion->save();
                        $codigo_menu_institucion_hijo = $hmenu_institucion->codigo_menu_institucion;
                    }

                    $submenu_institucion_pladre = SubMenuInstitucion::where('par_codigo_menu_institucion',$codigo_menu_institucion_padre)->where('codigo_menu_institucion',$codigo_menu_institucion_hijo)->first();
                    if(!$submenu_institucion_pladre instanceof SubMenuInstitucion){
                        $hmenu_institucion = new SubMenuInstitucion;
                        $hmenu_institucion->par_codigo_menu_institucion = $codigo_menu_institucion_padre;
                        $hmenu_institucion->codigo_menu_institucion = $codigo_menu_institucion_hijo;
                        $hmenu_institucion->codigo_estado = 8;                        
                        $hmenu_institucion->save();
                        \Log::info("Inserto el submenu plataforma ".$codigo_padre."\n");
                    }else{
                        // \Log::info("El Submenu ".$codigo_padre." ya existe \n");
                    }
                }
            }

            \Log::info("\n");
            \Log::info("termino la plataforma \n");

            // foreach($menu_administracion as $key_1 => $value_1) {
            //     $codigo_padre = $key_1;
            //     $hijos = $value_1;                
            //     $menu_institucion_padre = MenuInstitucion::where('codigo_item_menu',$codigo_padre)->where('codigo_institucion',$codigo_institucion)->where('codigo_menu',4)->first();
            //     if($menu_institucion_padre instanceof MenuInstitucion){
            //         $codigo_menu_institucion_padre = $menu_institucion_padre->codigo_menu_institucion;
            //     }
            //     else{
            //         // Insero al papa
            //         $pmenu_institucion = new MenuInstitucion;
            //         $pmenu_institucion->codigo_institucion = $codigo_institucion;
            //         $pmenu_institucion->codigo_menu = 4;
            //         $pmenu_institucion->codigo_estado = 8;
            //         $pmenu_institucion->codigo_item_menu = $codigo_padre;
            //         $pmenu_institucion->tipo_menu_institucion = 1;
            //         // $pmenu_institucion->orden_menu_institucion = $orden;
            //         $pmenu_institucion->save();
            //         $codigo_menu_institucion_padre = $pmenu_institucion->codigo_menu_institucion;                    
            //     }

            //     foreach($hijos as $hijo){
            //         $codigo_hijo = $hijo;
            //         $menu_institucion_hijo = MenuInstitucion::where('codigo_item_menu',$codigo_hijo)->where('codigo_institucion',$codigo_institucion)->where('codigo_menu',2)->first();
            //         if($menu_institucion_hijo instanceof MenuInstitucion){
            //             $codigo_menu_institucion_hijo = $menu_institucion_hijo->codigo_menu_institucion;
            //         }else{
            //             // Inserto el hijo
            //             $hmenu_institucion = new MenuInstitucion;
            //             $hmenu_institucion->codigo_institucion = $codigo_institucion;
            //             $hmenu_institucion->codigo_menu = 4;
            //             $hmenu_institucion->codigo_estado = 8;
            //             $hmenu_institucion->codigo_item_menu = $codigo_hijo;
            //             $hmenu_institucion->tipo_menu_institucion = 2;
            //             // $hmenu_institucion->orden_menu_institucion = $orden;
            //             $hmenu_institucion->save();
            //             $codigo_menu_institucion_hijo = $hmenu_institucion->codigo_menu_institucion;
            //         }

            //         $submenu_institucion_pladre = SubMenuInstitucion::where('par_codigo_menu_institucion',$codigo_menu_institucion_padre)->where('codigo_menu_institucion',$codigo_menu_institucion_hijo)->first();
            //         if(!$submenu_institucion_pladre instanceof SubMenuInstitucion){
            //             $hmenu_institucion = new SubMenuInstitucion;
            //             $hmenu_institucion->par_codigo_menu_institucion = $codigo_menu_institucion_padre;
            //             $hmenu_institucion->codigo_menu_institucion = $codigo_menu_institucion_hijo;
            //             $hmenu_institucion->codigo_estado = 8;                        
            //             $hmenu_institucion->save();
            //         }else{
            //             // \Log::info("El Submenu ".$codigo_padre." ya existe \n");
            //         }
            //     }
            // }

        }else{
            dd("No existe la institucion");
        }

        dd("registro el menu");
    }
}