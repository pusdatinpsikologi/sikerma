<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Laravel\Socialite\Socialite;

class LogoutController extends Controller
{
    public function logout(Request $request)
    {
        /** @var \SocialiteProviders\Keycloak\Provider $provider */
        $provider  = Socialite::driver('keycloak');
        $idToken = session('keycloak_id_token');
        $redirectUri = Config::get('app.url');

        $request->session()->invalidate();

        return redirect()->away(
            $provider->getLogoutUrl($redirectUri, env('KEYCLOAK_CLIENT_ID'), $idToken)
        );
    }
}
