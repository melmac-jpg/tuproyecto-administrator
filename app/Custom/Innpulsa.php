<?php

namespace Custom;

use Illuminate\Support\Collection;

class Innpulsa
{
    public static $challenge_reto1 = 113;

    public static function getResultScoreAdminManagement(Collection $answers)
    {
    	$score_admin_management = $answers->where('question_id', 1261)->first()->score_option+$answers->where('question_id', 1262)->first()->score_option+$answers->where('question_id', 1263)->first()->score_option+$answers->where('question_id', 1264)->first()->score_option;
    	return 'Hola mundo '.$score_admin_management;	
    }

    public static function getResultScoreHumanManagement(Collection $answers)
    {
    	$score_human_management = $answers->where('question_id', 1265)->first()->score_option+$answers->where('question_id', 1266)->first()->score_option+$answers->where('question_id', 1267)->first()->score_option+$answers->where('question_id', 1268)->first()->score_option;
    	return 'Hola mundo '.$score_human_management;	
    }

    public static function getResultScoreFinancialManagement(Collection $answers)
    {
    	$score_financial_management = $answers->where('question_id', 1269)->first()->score_option+$answers->where('question_id', 1270)->first()->score_option+$answers->where('question_id', 1271)->first()->score_option+$answers->where('question_id', 1272)->first()->score_option;
    	return 'Hola mundo '.$score_financial_management;	
    }

    public static function getResultScoreCommercialManagement(Collection $answers)
    {
    	$score_comercial_management = $answers->where('question_id', 1273)->first()->score_option+$answers->where('question_id', 1274)->first()->score_option+$answers->where('question_id', 1275)->first()->score_option+$answers->where('question_id', 1276)->first()->score_option;
    	return 'Hola mundo '.$score_comercial_management;	
    }

    public static function getResultScoreProductionManagement(Collection $answers)
    {
    	$score_production_management = $answers->where('question_id', 1277)->first()->score_option+$answers->where('question_id', 1278)->first()->score_option+$answers->where('question_id', 1279)->first()->score_option+$answers->where('question_id', 1280)->first()->score_option;
    	return 'Hola mundo '.$score_production_management;	
    }
}