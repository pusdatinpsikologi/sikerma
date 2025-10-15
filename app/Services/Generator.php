<?php

namespace App\Services;

use Visus\Cuid2\Cuid2;

class Generator
{
    /**
     * Create a new class instance.
     */
    public function setCuid2($length)
    {
        $cuid = new Cuid2($length);
        return $cuid->toString();
    }

    public function setClientId($length = 12)
    {
        $number = '';
        for ($i = 0; $i < $length; $i++) {
            $number .= random_int(0, 9);
        }
        return $number;
    }

    function generatePKCECodes()
    {
        // 43–128 chars recommended by spec
        $codeVerifier = bin2hex(random_bytes(64));

        // base64url encode SHA256 hash
        $codeChallenge = rtrim(strtr(
            base64_encode(hash('sha256', $codeVerifier, true)),
            '+/',
            '-_'
        ), '=');

        return [$codeVerifier, $codeChallenge];
    }
}
