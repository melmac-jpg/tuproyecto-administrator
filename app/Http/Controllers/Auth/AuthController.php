<?php

namespace App\Http\Controllers\Auth;

use App\User;
use Validator;
use App\Http\Controllers\Controller;
use Illuminate\Foundation\Auth\ThrottlesLogins;
use Illuminate\Foundation\Auth\AuthenticatesAndRegistersUsers;
use Illuminate\Http\Request;

use ReCaptcha\ReCaptcha;

use App\Models\Seguridad\Usuario, App\Models\Param\Institucion;

use Auth;

class AuthController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Registration & Login Controller
    |--------------------------------------------------------------------------
    |
    | This controller handles the registration of new users, as well as the
    | authentication of existing users. By default, this controller uses
    | a simple trait to add these behaviors. Why don't you explore it?
    |
    */

    use AuthenticatesAndRegistersUsers, ThrottlesLogins;

    protected $username = 'correo_electronico';

    protected $redirectPath = '/';

    protected $maxLoginAttempts = 3;

    /**
     * Create a new authentication controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->middleware('guest', ['except' => ['getLogout', 'dashboard']]);
    }

    /**
     * Show the application login form.
     *
     * @return \Illuminate\Http\Response
     */
    public function getLogin()
    {
        if (view()->exists('auth.authenticate')) {
            return view('auth.authenticate');
        }

        $institution = Institucion::findOrFail(session('institution')->codigo_institucion);
        return view('auth.login', compact('institution'));
    }

    /**
     * Handle a login request to the application.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function postLogin(Request $request)
    {
        // Validate ReCaptcha
        $institution = Institucion::findOrFail(session('institution')->codigo_institucion);
        $recaptcha = new ReCaptcha($institution->clave_secreta_captcha ?: config('tuproyecto.grecatcha_secret_key'));       
        $resp = $recaptcha->verify($request->get('g-recaptcha-response'), $request->ip());
        if (!$resp->isSuccess()) {            
            return redirect($this->loginPath())->withErrors(trans('app.grecaptcha'));
        }

        $this->validate($request, [
            $this->loginUsername() => 'required', 'password' => 'required',
        ]);

        // If the class is using the ThrottlesLogins trait, we can automatically throttle
        // the login attempts for this application. We'll key this by the username and
        // the IP address of the client making these requests into this application.
        $throttles = $this->isUsingThrottlesLoginsTrait();

        if ($throttles && $this->hasTooManyLoginAttempts($request)) {
            return $this->sendLockoutResponse($request);
        }

        $credentials = $this->getCredentials($request);

        // Validate admin rol
        if($request->has('correo_electronico')) {
            $user = Usuario::whereRaw("trim(lower(correo_electronico)) = trim(lower('{$request->correo_electronico}'))")
                ->whereRaw("trim(lower(correo_electronico)) != ''")->whereNotNull('correo_electronico')->first();
            if($user instanceof Usuario) {
            	// Ability login admin
            	if( $user->ability('admin,super-admin', 'login-admin') ) {
                    if (Auth::attempt($credentials, $request->has('remember'))) {
                        return $this->handleUserWasAuthenticated($request, $throttles);
                    }

                    // If the login attempt was unsuccessful we will increment the number of attempts
                    // to login and redirect the user back to the login form. Of course, when this
                    // user surpasses their maximum number of attempts they will get locked out.
                    if ($throttles) {
                        $this->incrementLoginAttempts($request);
                    }
                }
            }
        }

        return redirect($this->loginPath())
            ->withInput($request->only($this->loginUsername(), 'remember'))
            ->withErrors([
                $this->loginUsername() => $this->getFailedLoginMessage(),
            ]);
    }

    /**
     * Display a index dashboard.
     *
     * @return \Illuminate\Http\Response
     */
    public function dashboard()
    {
        return view('dashboard.main');
    }
}
