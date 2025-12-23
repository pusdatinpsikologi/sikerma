<?php

namespace App\Services;

use App\DTO\Response\NotificationDTO;
use App\Repository\NotificationRepository;

class AppNotificationService
{
    public function __construct(private readonly NotificationRepository $notificationRepository) {}

    public function getAllNotifications()
    {
        $notifications = $this->notificationRepository->getAllNotifications();
        return NotificationDTO::fromCollection($notifications);
    }

    public function markNotificationAsRead(string $app_id)
    {
        return $this->notificationRepository->markNotificationAsRead($app_id);
    }
}
