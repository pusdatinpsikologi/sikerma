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
        $notifications = $this->dashboardService->getAllNotifications();
        $proposal_submission = $this->proposalSubmissionService->getAllProposalForDashboard($request);
        $activities = $this->activityService->getAllActivitiesForDashboard();
        return Inertia::render(
            'dashboard',
            [
                'dashboard' => fn() => $stats,
                'notifications' => fn() => $notifications,
                'proposal_submissions' => fn() => $proposal_submission,
                'activity_for_dashboard' => fn() => $activities,
            ]
        );
    }

    public function markNotificationAsRead(string $app_id, Request $request)
    {
        $notificationMarkAsRead = $this->dashboardService->markNotificationAsRead($app_id);
        if ($notificationMarkAsRead) {
            return to_route($request->url, ['tab' => $request->tab]);
        }
    }
}
