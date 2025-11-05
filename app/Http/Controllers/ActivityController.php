<?php

namespace App\Http\Controllers;

use App\Services\ActivityService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityController extends Controller
{
    public function __construct(private readonly ActivityService $activityService) {}

    public function getAllActivities()
    {
        $activities = $this->activityService->getAllActivities();
        return Inertia::render('activity/index', ['activities' => $activities]);
    }

    public function getActivityByID(Request $request)
    {
        return Inertia::render('activity/detail', []);
    }

    public function payActivity(Request $request) {}
}
