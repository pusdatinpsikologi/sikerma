<?php

namespace App\Services;

use Illuminate\Support\Facades\Storage;

class UtilService
{
    public function generateUniqueCode($length = 10)
    {
        $charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        $charsetLength = strlen($charset);
        $bytes = random_bytes($length);
        $result = '';

        for ($i = 0; $i < $length; $i++) {
            $index = ord($bytes[$i]) % $charsetLength;
            $result .= $charset[$index];
        }
        return $result;
    }

    public function saveDocument($request, $folder)
    {
        $document = $request->file('document');
        $fileName = $document->getClientOriginalName();
        Storage::disk('local')->putFileAs($folder, $document, $fileName);
        return  "/private/{$folder}/" . $fileName;
    }
}
