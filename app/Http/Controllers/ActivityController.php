<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityController extends Controller
{
    public function getAllActivities()
    {
        return Inertia::render('activity/index', []);
    }

    public function getActivityByID(Request $request)
    {
        return Inertia::render('activity/detail', []);
    }

    public function payActivity(Request $request) {}
}
