<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class HandleKeycloakRefreshToken
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $expiresAt = session('keycloak_expires_in');
        $idToken = session('keycloak_id_token');

        if ($expiresAt && now()->greaterThanOrEqualTo(now()->createFromTimestamp($expiresAt)->subMinute())) {
            Log::info('🔄 Refreshing Keycloak token... old expiry: ' . $expiresAt);

            $newToken = \App\Services\KeycloakService::refreshToken();

            if ($newToken) {
                Log::info('✅ Keycloak token refreshed', [
                    'access_token'  => substr(session('keycloak_access_token'), 0, 20) . '...',
                    'expires_in'    => session('keycloak_expires_in'),
                ]);
            } else {
                Auth::logout();
                session()->invalidate();

                $redirectUri = Config::get('app.url');
                return Inertia::location("https://login.ui.ac.id/realms/main/protocol/openid-connect/logout?post_logout_redirect_uri=$redirectUri&client_id=psikologi-ruang&id_token_hint=$idToken");
            }
        }

        return $next($request);
    }
}
