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
		Route::group(['prefix' => 'fase'], function()
		{
			Route::resource('documentador', 'DocumentadorController', ['only' => ['index', 'show', 'update']]);
		});
		Route::resource('fase', 'FaseController', ['only' => ['index']]);

		Route::resource('usuario', 'FaseUsuarioController', ['only' => ['index', 'update']]);
		Route::resource('reporte', 'ConvocatoriaReporteController', ['only' => ['index', 'store', 'update']]);
	});
	Route::resource('convocatoria', 'ConvocatoriaController', ['only' => ['index', 'show']]);

	/*
	| Prefix Evaluations
	*/
	Route::group(['prefix' => 'evaluacion'], function()
	{
		Route::resource('asignacion', 'AsignacionJuradoController', ['only' => ['index']]);
	});
	Route::resource('evaluacion', 'EvaluacionEmprendimientoController', ['only' => ['index', 'show']]);

	/*
	| Prefix Survey
	*/
	Route::group(['prefix' => 'encuesta'], function()
	{
		// 
	});
	Route::resource('encuesta', 'EncuestaController', ['only' => ['index', 'show']]);

	/*
	| Prefix Article
	*/
	Route::group(['prefix' => 'contenido'], function()
	{
		// 
	});
	Route::resource('contenido', 'ContenidoController', ['only' => ['index', 'create', 'store']]);

	/*
	| Prefix Category Product
	*/
	Route::group(['prefix' => 'categoriaproducto'], function()
	{
		// 
	});
	Route::resource('categoriaproducto', 'CategoriaProductoController', ['only' => ['index']]);

	/*
	| Prefix Resultado Evaluación
	*/
	Route::group(['prefix' => 'resultadoevaluacion'], function()
	{
		// 
	});
	Route::resource('resultadoevaluacion', 'ResultadoEvaluacionController', ['only' => ['index']]);


	/*
	| Prefix File
	*/
	Route::group(['prefix' => 'file'], function()
	{
		Route::post('temp', ['as' => 'file.temp', 'uses' => 'FileController@temp']);
	});
});
