<?php

namespace App\Http\Controllers;

use App\Services\Generator;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class RedirectController extends Controller
{
    private $generator;

    public function __construct()
    {
        $this->generator = new Generator();
    }

    public function redirect(Request $request)
    {
        [$verifier, $challenge] = $this->generator->generatePKCECodes();

        $socialiteRedirect = Socialite::driver('keycloak')->redirect(); // RedirectResponse
        $targetUrl = $socialiteRedirect->getTargetUrl();

        // Append PKCE params to the Keycloak auth URL
        $sep = Str::contains($targetUrl, '?') ? '&' : '?';
        $targetUrlWithPkce = $targetUrl . $sep
            . 'code_challenge=' . urlencode($challenge)
            . '&code_challenge_method=S256';

        if ($request->has('idp_hint')) {
            $targetUrlWithPkce .= '&kc_idp_hint=' . 'google';
        }

        // Redirect the user to Keycloak and flash the verifier to session
        // (RedirectResponse::with() stores flash data in the session)
        return redirect()->away($targetUrlWithPkce)->with('pkce_verifier', $verifier);
    }
}
