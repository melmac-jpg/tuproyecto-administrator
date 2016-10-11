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
}
