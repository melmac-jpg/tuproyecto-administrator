<?php

namespace Custom;

use Illuminate\Support\Collection;

class Innpulsa
{
    public static $challenge_reto1 = 113;

    public static function getResultScoreAdminManagement(Collection $answers)
    {    	
    	
    	$result = new \stdClass();
    	$score_admin_management = $answers->where('question_id', 1261)->first()->score_option+$answers->where('question_id', 1262)->first()->score_option+$answers->where('question_id', 1263)->first()->score_option+$answers->where('question_id', 1264)->first()->score_option;
    	$texto_respuesta = "";
    	if($score_admin_management<8){
    		$texto_respuesta = "<p>Para el crecimiento de una compañía es muy importante definir un norte claro y una meta de hacia donde quiere llevar su empresa, el cual debe ser comunicado e interiorizado por cada uno de los colaboradores de la compañía.</p><p>Estar en contacto con sus clientes permanentemente es primordial, para identificar que les “duele” y como el producto o servicio desarrollado por su empresa ayuda a resolver ese dolor,  preparare un discurso de su propuesta de valor, claro y contundente, que le permita explicarle a sus clientes por qué deben comprarle su producto o servicio y no el de la competencia. Fortalecer esta área de la compañía le permitirá aprovechar de mejor manera las oportunidades y amenazas que constantemente influirán en el desempeño de su compañía.</p>";
    	}
    	else if($score_admin_management<16){
    		$texto_respuesta = "<p>Es importante revisar las metas de crecimiento de mediano plazo de su empresa, teniendo en cuenta  el diferencial, el potencial de mercado, y la retroalimentación que realizan los clientes de su producto o servicio.</p><p>Fortalecer constantemente esta área de la compañía le permitirá aprovechar de mejor manera las oportunidades y amenazas que constantemente influirán en el desempeño de su compañía.</p>";
    	}
    	else{
    		$texto_respuesta = "<p>Su empresa tiene claramente definido el norte y las metas a alcanzar en el mediano plazo, es importante asegurarse que este norte y las metas sean conocidas y acogidas por cada uno de los colaboradores de su empresa, que cada uno de ellos se sienta identificado con la razón de ser de la compañía, y  que este sentido de pertenencia se trasmita a sus clientes y aliados.</p><p>Es primordial seguir fortaleciendo las relaciones con sus clientes, pues ellos son la fuente de potenciales mejoras a sus productos y servicios actuales, y junto con información del entorno ofrecerán insumos para desarrollar nuevos productos o servicios.</p>";
    	}
    	$result->texto_respuesta = $texto_respuesta;
    	$result->score = round($score_admin_management/4);
    	$result->title = "Gestión Administrativa";
    	return $result;
    }

    public static function getResultScoreHumanManagement(Collection $answers)
    {
    	$result = new \stdClass();
    	$score_human_management = $answers->where('question_id', 1265)->first()->score_option+$answers->where('question_id', 1266)->first()->score_option+$answers->where('question_id', 1267)->first()->score_option+$answers->where('question_id', 1268)->first()->score_option;
    	$texto_respuesta = "";
    	if($score_human_management<8){
    		$texto_respuesta = "<p>La empresa cuenta con oportunidades de crecer y ser mas competitiva en el mercado si empieza a innovar en su interior, estas innovaciones puede ser enfocadas en productos/servicios, procesos o modelo de negocio. Es importante que, en primera medida, la compañía establezca mecanismos para que los colaboradores planteen sus ideas; y procesos para evaluar, seleccionar y ejecutar las ideas con mayor potencial, y de esta manera comenzar a crear una cultura innovadora dentro la compañía.</p><p>Para esto es primordial ejecutar acciones encaminadas a fortalecer el desarrollo del capital humano de la empresa, en pro de un mayor sentido de pertenencia, una mayor motivación y un clima laboral optimo para el libre desarrollo profesional.</p>";
    	}
    	else if($score_human_management<16){
    		$texto_respuesta = "La empresa cuenta con oportunidades de crecer y ser mas competitiva en el mercado si fortalece la innovación en su interior, estas innovaciones puede ser enfocadas en productos, procesos o modelo de negocio. Es importante acelerar las acciones que están implementando para fortalecer el desarrollo del capital humano de la empresa, y hacer de las innovaciones una realidad en la compañía.";
    	}
    	else{
    		$texto_respuesta = "La empresa ya implementa innovaciones al interior de la compañía, es recomendable que fortalezcan su articulación con el ecosistema de innovación y emprendimiento, y se apalanquen en instrumentos de fomento a la Ciencia, tecnología e innovación, lo cual les permitirá acelerar este proceso innovador y mantenerse a la vanguardia en su industria.";
    	}
    	$result->texto_respuesta = $texto_respuesta;
    	$result->score = round($score_human_management/4);
    	$result->title = "Gestión humana y cultura de la innovación";
    	return $result;
    }

    public static function getResultScoreFinancialManagement(Collection $answers)
    {
    	$result = new \stdClass();
    	$score_financial_management = $answers->where('question_id', 1269)->first()->score_option+$answers->where('question_id', 1270)->first()->score_option+$answers->where('question_id', 1271)->first()->score_option+$answers->where('question_id', 1272)->first()->score_option;
    	$texto_respuesta = "";
    	if($score_financial_management<8){
    		$texto_respuesta = "<p>Es primordial que siempre la compañía maneje cuentas separadas de las cuentas personales de sus dueños, pues esto le permite conocer,  analizar y tomar los correctivos necesarios para tener una buena salud financiera de la empresa.</p><p>Es importante implementar un mecanismo financiero en su empresa que le permita identificar de manera clara cuáles son sus ingresos, costos  y gastos,  para establecer si su negocio es rentable o no, es decir, saber si está perdiendo o ganando dinero.</p><p>Es recomendable construir estados financieros como balance, estado de resultados y flujo de caja, los cuales le permitirán organizar la información financiera de su empresa de manera periódica para tomar decisiones estratégicas e inteligentes que lo lleven al crecimiento económico de su empresa.</p>";
    	}
    	else if($score_financial_management<16){
    		$texto_respuesta = "<p>La organización de la información financiera en una empresa es un factor determinante para el funcionamiento de la misma, llevar un control diario de los costos, gastos, ingresos  es imprescindible para estar al tanto de todas las transacciones y poder solventar de forma rápida los problemas de liquidez que puedan darse durante la operación de la empresa.</p><p>Es recomendable implementar al interior de su empresa procedimientos, normas o políticas para el manejo de las diferentes transacciones como: compras, ventas, entradas y salidas de caja, pagos, etc.; esto le permitirá mantener unificada la información.</p>";
    	}
    	else{
    		$texto_respuesta = "Su empresa cuenta con una organización financiera que le permite estar al tanto de las transacciones realizadas por su empresa, se recomienda hacer una revisión y comparación periódica de estos y utilizar y analizar  indicadores  que le permitan determinar el estado de su empresa en términos de crecimiento,  liquidez, eficiencia, desempeño, productividad, entre otros. Se recomienda hacer una revisión periódica de los indicadores financieros para medir la efectividad de sus acciones en el mercado y de su negocio en el tiempo.";
    	}
    	$result->texto_respuesta = $texto_respuesta;
    	$result->score = round($score_financial_management/4);
    	$result->title = "Gestión Financiera";
    	return $result;
    }

    public static function getResultScoreCommercialManagement(Collection $answers)
    {
    	$result = new \stdClass();
    	$score_comercial_management = $answers->where('question_id', 1273)->first()->score_option+$answers->where('question_id', 1274)->first()->score_option+$answers->where('question_id', 1275)->first()->score_option+$answers->where('question_id', 1276)->first()->score_option;
    	$texto_respuesta = "";
    	if($score_comercial_management<8){
    		$texto_respuesta = "<p>Su empresa debe concentrar esfuerzos en definir e identificar con claridad a su cliente, sus necesidades, sus gustos y sus patrones de comportamiento, de manera que pueda garantizar que su oferta de productos y/o servicios es adecuada para su cliente objetivo. Una vez usted conoce a su cliente, es importante diseñar estrategias adecuadas para encontrar los canales para poder llegar a él y de ésta manera aumentar la probabilidad de incrementar  sus ventas.</p><p>Es importante  estar en constante contacto con su cliente validando que sus productos y/o servicios sean adecuados para él, pues es por éste que su compañía se mantiene en el mercado.</p>";
    	}
    	else if($score_comercial_management<16){
    		$texto_respuesta = "La empresa debe fortalecer su estrategia  para llegar a sus clientes, utilizando los canales óptimos y manteniendo un diferencial claro de sus productos y/o servicios frente a los de su competencia. Es importante  estar en constante contacto con su cliente validando que sus productos y/o servicios sean adecuados para él, pues es por éste que su compañía se mantiene en el mercado.";
    	}
    	else{
    		$texto_respuesta = "Su empresa se encuentra en un nivel óptimo en el  área de mercadeo y ventas dado que tiene plenamente identificado a su cliente objetivo y su diferencial vs la competencia. No obstante, es importante que la empresa alimente el deseo de ser la número uno en el mercado que atiende, para lo cual se le recomienda que desarrolle plan de expansión de mercado, en dónde contemple nuevos nichos de mercado, posibilidades de internacionalización y su potencial de desarrollar nuevos productos y/o servicios.";
    	}
    	$result->texto_respuesta = $texto_respuesta;
    	$result->score = round($score_comercial_management/4);
    	$result->title = "Gestión Comercial";
    	return $result;
    }

    public static function getResultScoreProductionManagement(Collection $answers)
    {
    	$result = new \stdClass();
    	$score_production_management = $answers->where('question_id', 1277)->first()->score_option+$answers->where('question_id', 1278)->first()->score_option+$answers->where('question_id', 1279)->first()->score_option+$answers->where('question_id', 1280)->first()->score_option;
    	$texto_respuesta = "";
    	if($score_production_management<8){
    		$texto_respuesta = "<p>La empresa debe conocer en detalle cómo calcular los precios de venta de sus productos y servicios, partiendo del calculo de los costos y gastos de producción como pueden ser las materias primas, mano de obra, infraestructura, entre otros; y la rentabilidad que esperan obtener, sin dejar de lado que esta información debe ser contrastada con los precios de mercado y de la competencia.</p><p>El ciclo productivo y la capacidad instalada de la compañía debe ser estimada adecuadamente por la empresa, pues esta información es útil para gestionar mejoras que le permitan capturar eficiencias de producción que redunden en una mayor productividad.</p>";
    	}
    	else if($score_production_management<16){
    		$texto_respuesta = "La empresa debe identificar oportunidades de mejora dentro de su proceso productivo que le permitan  ser más eficiente y alcanzar las metas futuras de la compañia,  partiendo del conocimiento de los precios de venta de sus productos y servicios, así como del cumplimiento de la normatividad vigente. 
";
    	}
    	else{
    		$texto_respuesta = "<p>Su empresa se encuentra en un nivel óptimo en el área de producción, puesto que tiene plenamente definido un proceso de calculo de precio de venta de sus productos y servicios, determinada su capacidad instalada, y cumple con la normatividad vigente.</p><p>Es importante, gestionar una comunicación eficiente entre las áreas de mercadeo y la de producción para incorporar mejora a sus procesos de cara a la satisfacción de los clientes.</p>";
    	}
    	$result->texto_respuesta = $texto_respuesta;
    	$result->score = round($score_production_management/4);
    	$result->title = "Gestión de la producción";
    	return $result;
    }
}