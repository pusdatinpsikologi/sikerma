<?php

namespace App\Services;

use App\Models\Partner;
use Illuminate\Http\Request;

class PartnerService
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function createPartner(Request $request)
    {
        $requestPayload = $request->all();
        $newPartner = Partner::create([
            "category" => $requestPayload['category'],
            "name" => $requestPayload['name'],
            "address" => $requestPayload['address'],
            "created_by" => auth()->guard('web')->user()->email,
        ]);
        $newPartner->save();
        return $newPartner;
    }
}
