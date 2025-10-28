<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityEvaluationController extends Controller
{
    public function getAllActivityEvaluations()
    {
        return Inertia::render('activity-evaluation/index', []);
    }

    public function getActivityEvaluationByID(Request $request)
    {
        return Inertia::render('activity-evaluation/detail', []);
    }
}
