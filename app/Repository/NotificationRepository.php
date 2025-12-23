<?php

namespace App\Repository;

use App\Models\Notification;
use App\Models\NotificationsUser;

class NotificationRepository
{

    public function __construct() {}

    public function getAllNotifications()
    {
        $loggedInUser = auth()->guard('web')->user();
        return Notification::with('users')
            ->whereHas('users', function ($query) use ($loggedInUser) {
                if ($loggedInUser !== null) {
                    $query->where('user_id', $loggedInUser->id);
                }
            })
            ->select('id', 'app_id', 'type', 'title', 'body', 'created_at')
            ->orderBy('created_at', 'desc')
            ->get()
            ->all();
    }

    public function markNotificationAsRead(string $app_id)
    {
        $notification_user = NotificationsUser::whereCuid($app_id)->first();
        $notification_user->update(['read_at' => now()]);
        return $notification_user;
    }
}
