<?php

namespace App\Services;

use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
use NumberFormatter;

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

    function formatCurrency($value)
    {
        $formatter = new NumberFormatter('id_ID', NumberFormatter::CURRENCY);
        $formatter->setAttribute(NumberFormatter::FRACTION_DIGITS, 0);
        return $formatter->formatCurrency($value, 'IDR');
    }

    function formatDate($date)
    {
        return Carbon::parse($date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');
    }

    public function getRatingText($rating)
    {
        if ($rating >= 1.0 && $rating <= 1.59) {
            return "Sangat Kurang";
        }
        if ($rating >= 1.6 && $rating <= 2.59) {
            return "Kurang Baik";
        }
        if ($rating >= 2.6 && $rating <= 3.59) {
            return "Cukup";
        }
        if ($rating >= 3.6 && $rating <= 4.59) {
            return "Baik";
        }
        if ($rating >= 4.6 && $rating <= 5.0) {
            return "Sangat Baik";
        }
        return "Belum Dinilai";
    }
}
