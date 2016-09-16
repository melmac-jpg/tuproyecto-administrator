<?php

/*
|--------------------------------------------------------------------------
| Application Routes
|--------------------------------------------------------------------------
|
| Here is where you can register all of the routes for an application.
| It's a breeze. Simply tell Laravel the URIs it should respond to
| and give it the controller to call when that URI is requested.
|
*/

Route::group(['prefix' => 'auth'], function()
{
	Route::post('login', ['as' => 'auth.login', 'uses' => 'Auth\AuthController@postLogin']);
	Route::get('logout', ['as' => 'auth.logout', 'uses' => 'Auth\AuthController@getLogout']);
	Route::get('login', ['as' => 'login', 'uses' => 'Auth\AuthController@getLogin']);
});

/*
|--------------------------------------------------------------------------
| Secure Routes Application
|--------------------------------------------------------------------------
*/
Route::group(['middleware' => 'auth'], function()
{
	Route::get('/', ['as' => 'dashboard', 'uses' => 'Auth\AuthController@dashboard']);
	/*
	|--------------------------------------------------------------------------
	| Secure Routes Application
	|--------------------------------------------------------------------------
	*/

	Route::resource('menu', 'MenuController', ['only' => ['index','destroy']]);

	/*
	| Prefix Programs
	*/
	Route::group(['prefix' => 'convocatoria'], function()
	{
		/*
		| Prefix User Program
		*/
		Route::group(['prefix' => 'usuario'], function()
		{
			Route::post('correo', array('as' => 'convocatoria.usuario.correo', 'uses' => 'FaseUsuarioController@sendMail'));
		});

		Route::resource('usuario', 'FaseUsuarioController', ['only' => ['index']]);
		Route::get('reporte', ['as' => 'convocatoria.report', 'uses' => 'ConvocatoriaController@report']);
	});
	Route::resource('convocatoria', 'ConvocatoriaController', ['only' => ['index', 'show']]);
});