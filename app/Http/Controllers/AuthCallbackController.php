<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\Generator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AuthCallbackController extends Controller
{
    private $generator;

    public function __construct()
    {
        $this->generator = new Generator();
    }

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
        $userInfoResp = Http::withToken($accessToken)->get($userinfoUrl);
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

        $new_user = null;
        $existing_user = User::where('email', $userInfo['email'])
            ->orWhere('account_email', $userInfo['email'])
            ->first();

        if ($existing_user) {
            $existing_user->update([
                'account_name' => $userInfo['name'],
                'account_email' => $userInfo['email'],
                'updated_by' => $userInfo['email'],
            ]);
        } else {
            $new_user = User::create([
                'client_id' => $this->generator->setClientId(),
                'name' => $userInfo['name'],
                'account_name' => $userInfo['name'],
                'email' => $userInfo['email'],
                'account_email' => $userInfo['email'],
                'email_verified_at' => now(),
                'created_by' => $userInfo['email'],
            ]);

            if (isset($userInfo['kodeIdentitas'])) {
                $new_user->assignRole('psychology-student');
                $new_user->save();
            } else {
                $new_user->assignRole('external');
                $new_user->save();
            }
        }

        Auth::guard('web')->login($new_user ?? $existing_user);

        if ($new_user || !str_contains($existing_user->roles[0]?->name, 'staff')) {
            // return redirect()->route('rooms'); // not staff account
        }
        // return redirect()->route('dashboard'); // staff account
    }
}
