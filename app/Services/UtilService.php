<?php

namespace App\Services;

use Illuminate\Support\Facades\Storage;

class UtilService
{
    public function generateUniqueCode($length = 10)
    {
        $charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $charsetLength = strlen($charset);
        $bytes = random_bytes($length);
        $result = '';

        for ($i = 0; $i < $length; $i++) {
            $index = ord($bytes[$i]) % $charsetLength;
            $result .= $charset[$index];
        }
        return $result;
    }

    public function saveDocument($file, $folder)
    {
        $fileName = $file->getClientOriginalName();
        Storage::disk('local')->putFileAs($folder, $file, $fileName);
        return  "/private/{$folder}/" . $fileName;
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
