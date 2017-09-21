<?php

/**
 * Get the path to a versioned Elixir file.
 *
 * @param  string  $file
 * @return string
 *
 * @throws \InvalidArgumentException
 */
function elixir($file, $buildPath = 'build/')
{
    $manifest = null;

    if (is_null($manifest)) {
        $manifest = json_decode(file_get_contents(public_path($buildPath .'rev-manifest.json')), true);
    }

    if (isset($manifest[$file])) {
        return url($buildPath . $manifest[$file]);
    }

    throw new InvalidArgumentException("File {$file} not defined in asset manifest.");
}

function after($this, $inthat)
{
    if (!is_bool(strpos($inthat, $this)))
    return substr($inthat, strpos($inthat,$this) + strlen($this));
}

/**
 * Get URL friendly "slug" from the given string
 *
 * @param  string  $string
 * @return string
 *
 * @throws \InvalidArgumentException
 */
function slugtp($string, $table, $field, $contador = 0)
{
	$string = str_slug($string, "-");
	$slug = $contador > 0 ? sprintf("%s-%d", $string, $contador) : $string;

	$object = DB::table($table)->whereRaw("trim(lower($field)) = trim(lower('$slug'))")->first();

	if(!is_null($object)) {
		$contador ++;
		$slug = slugtp($string, $table, $field, $contador);
	}

	return $slug;
}

function urlPlatform($uri)
{
	$url = session('institution')->url_institucion;
	return $url.$uri;
}
