<?php

namespace App\Http\Controllers;

use App\Services\PartnerService;
use Illuminate\Http\Request;

class PartnerController extends Controller
{
    private $partnerService;
    public function __construct()
    {
        $this->partnerService = new PartnerService();
    }

    public function createPartner(Request $request)
    {
        $isRequestValid = $request->validate([
            'category' => 'required',
            'name' => 'required',
            'address' => 'required',
        ]);

        if ($isRequestValid) {
            $newPartner =  $this->partnerService->createPartner($request);
            return response()->json([
                'partner_name' => $newPartner->name,
                'message' => 'Partner created successfully',
            ]);
        }
    }
}
