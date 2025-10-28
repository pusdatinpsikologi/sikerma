<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function getAllActor(Request $request)
    {
        return Inertia::render('actor/index', []);
    }

    public function getAdministratorByID(Request $request)
    {
        return Inertia::render('actor/admin-detail', []);
    }

    public function getPartnerByID(Request $request)
    {
        return Inertia::render('actor/partner-detail', []);
    }
}
