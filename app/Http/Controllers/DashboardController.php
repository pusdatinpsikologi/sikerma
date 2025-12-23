<?php

namespace App\Http\Controllers;

use App\Services\ActivityService;
use App\Services\DashboardService;
use App\Services\ProposalSubmissionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        private readonly DashboardService $dashboardService,
        private readonly ProposalSubmissionService $proposalSubmissionService,
        private readonly ActivityService $activityService
    ) {}

    public function getDashboardStats(Request $request)
    {
        $stats = $this->dashboardService->getDashboardStats();
        $proposal_submission = $this->proposalSubmissionService->getAllProposalForDashboard($request);
        $activities = $this->activityService->getAllActivitiesForDashboard($request);
        return Inertia::render(
            'dashboard',
            [
                'dashboard' => fn() => $stats,
                'proposal_submissions' => fn() => $proposal_submission,
                'activity_for_dashboard' => fn() => $activities,
            ]
        );
    }
}
