<?php

namespace App\Http\Controllers;

use App\DTO\Request\AddPartnerDTO;
use App\Services\PartnerService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PartnerController extends Controller
{
    public function __construct(private readonly PartnerService $partnerService) {}
}
