<?php

namespace App\Http\Controllers;

use App\Services\AppNotificationService;
use Illuminate\Http\Request;

class AppNotificationController extends Controller
{
    public function __construct(
        private readonly AppNotificationService $appNotificationService
    ) {}

    public function getAllNotifications()
    {
        return $this->appNotificationService->getAllNotifications();
    }

    public function markNotificationAsRead(string $app_id, Request $request)
    {
        $notificationMarkAsRead = $this->appNotificationService->markNotificationAsRead($app_id);
        if ($notificationMarkAsRead) {
            return to_route($request->url, ['tab' => $request->tab]);
        }
    }
}
