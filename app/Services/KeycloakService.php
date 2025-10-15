<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class KeycloakService
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public static function refreshToken()
    {
        $refreshToken = session('keycloak_refresh_token');
        if (!$refreshToken) {
            return null;
        }

        $response = Http::asForm()->post(config('services.keycloak.base_url') . '/realms/main/protocol/openid-connect/token', [
            'grant_type'    => 'refresh_token',
            'client_id'     => config('services.keycloak.client_id'),
            'refresh_token' => $refreshToken,
        ]);

        if (!$response->ok()) {
            return null;
        }

        $data = $response->json();

        session([
            'keycloak_access_token'  => $data['access_token'],
            'keycloak_refresh_token' => $data['refresh_token'],
            'keycloak_expires_in'    => now()->addSeconds($data['expires_in'])->timestamp,
            'keycloak_id_token'      => $data['id_token'] ?? null,
        ]);

        return $data;
    }
}
