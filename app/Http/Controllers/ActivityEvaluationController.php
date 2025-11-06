<?php

namespace App\Http\Controllers;

use App\Services\ActivityEvaluationService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityEvaluationController extends Controller
{

    public function __construct(
        private readonly ActivityEvaluationService $activityEvaluationService
    ) {}

    public function getAllActivityEvaluation()
    {
        $activityEvaluations = $this->activityEvaluationService->getAllActivityEvaluation();
        return Inertia::render('activity-evaluation/index', ['activity_evaluations' => $activityEvaluations]);
    }

    public function getActivityEvaluationByID(Request $request)
    {
        return Inertia::render('activity-evaluation/detail', []);
    }
}
