<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Laravel\Socialite\Socialite;

class AuthCallbackController extends Controller
{

    public function __construct() {}

    public function callback(Request $request)
    {
        $code = $request->get('code');
        $verifier = session()->pull('pkce_verifier');

        if (!$code || !$verifier) {
            Log::error('No code or verifier returned from Keycloak');
        }

        // Keycloak token endpoint
        $base = rtrim(config('services.keycloak.base_url'), '/');
        $realm = config('services.keycloak.realms');
        $tokenUrl = "{$base}/realms/{$realm}/protocol/openid-connect/token";

        // Exchange authorization code for tokens, include code_verifier
        /** @var Response $response */
        $response = Http::asForm()->post($tokenUrl, [
            'grant_type'    => 'authorization_code',
            'client_id'     => config('services.keycloak.client_id'),
            'redirect_uri'  => config('services.keycloak.redirect'),
            'code'          => $code,
            'code_verifier' => $verifier,
        ]);

        if (! $response->successful()) {
            abort(500, 'Token exchange failed: ' . $response->body());
        }

        $tokens = $response->json();
        $accessToken = $tokens['access_token'] ?? null;
        if (! $accessToken) {
            abort(500, 'No access token returned');
        }

        $userinfoUrl = "{$base}/realms/{$realm}/protocol/openid-connect/userinfo";
        $client = Http::withToken($accessToken);

        /** @var Response $userInfoResp */
        $userInfoResp = $client->get($userinfoUrl);

        if (! $userInfoResp->successful()) {
            abort(500, 'Failed to fetch user profile: ' . $userInfoResp->body());
        }
        $userInfo = $userInfoResp->json();

        session([
            'keycloak_access_token'  => $tokens['access_token'],
            'keycloak_refresh_token' => $tokens['refresh_token']  ?? null,
            'keycloak_expires_in'    => now()->addSeconds($tokens['expires_in'])->timestamp,
            'keycloak_id_token'      => $tokens['id_token'],
        ]);

        $existing_user = User::where('email', $userInfo['email'])
            ->first();

        if ($existing_user === null) {
            /** @var \SocialiteProviders\Keycloak\Provider $provider */
            $provider  = Socialite::driver('keycloak');
            $idToken = session('keycloak_id_token');
            $redirectUri = Config::get('app.url');
            $request->session()->invalidate();
            session(['sso_error' => 'Akun dengan email ' . $userInfo['email'] . ' tidak ditemukan. Silakan hubungi administrator untuk pembuatan akun.',]);
            return redirect()->away(
                $provider->getLogoutUrl($redirectUri, env('KEYCLOAK_CLIENT_ID'), $idToken)
            );
        }

        Auth::guard('web')->login($existing_user);
        return redirect()->route('dashboard');
    }
}
