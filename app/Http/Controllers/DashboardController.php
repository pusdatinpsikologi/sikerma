<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(private readonly DashboardService $dashboardService) {}

    public function getDashboardStats()
    {
        $stats = $this->dashboardService->getDashboardStats();
        $notifications = $this->dashboardService->getAllNotifications();
        return Inertia::render(
            'dashboard',
            [
                'dashboard' => fn() => $stats,
                'notifications' => fn() => $notifications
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
