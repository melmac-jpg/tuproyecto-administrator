<?php

class TuProyecto
{
	public static function encryptSrcParams($data)
	{
		foreach($data as $index => $value) {
			$data[$index] = Crypt::encrypt($value);
	    }
	    return implode(Config::get('tuproyecto.src_params_separate'), $data);
	}

	public static function decryptSrcParams($data = null)
	{
		if($data != null) {
			$data = explode(Config::get('tuproyecto.src_params_separate'), $data);
			foreach($data as $index => $value) {
				$data[$index] = Crypt::decrypt($value);
			}
		}
		return $data;
	}

	/**
	  * Return name user string
	  * @param string $string
	  * @return string
	  */
	public static function unwantedCharacters($string)
	{
		$string = trim($string);
		// Unwanted:  {UPPERCASE} ; / ? : @ & = + $ , . ! ~ * ' ( )
	    $string = strtolower($string);
	    // Strip accents
		$string = strtr(utf8_decode($string), utf8_decode('àáâãäçèéêëìíîïñòóôõöùúûüýÿÀÁÂÃÄÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ'), 'aaaaaceeeeiiiinooooouuuuyyAAAAACEEEEIIIINOOOOOUUUUY');
	    // Strip any unwanted characters
	    $string = preg_replace("/[^a-z0-9_\s-]/", "", $string);
	    return $string;
	}

	public static function getPastYears($data)
	{
	    $anios = [];
	    for($i = date('Y'); $i >= (date('Y') - $data); $i--){
	        $anios[$i] = $i;
	    }
	    return $anios;
	}
}
