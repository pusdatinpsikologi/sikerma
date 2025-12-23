<?php

namespace App\DTO\Response;

use Carbon\Carbon;

class NotificationDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $type,
        public readonly string $title,
        public readonly string $body,
        public readonly string $created_at,
        public readonly string $created_at_human,
        public readonly ?string $read_at,
    ) {}

    public static function fromModel(object $notification): ?self
    {
        return new self(
            $notification->app_id,
            $notification->type,
            $notification->title,
            $notification->body,
            $notification->created_at,
            $notification->created_at_human,
            $notification->read_at,
        );
    }

    public static function fromCollection(array $notifications): ?array
    {
        $loggedInUser = auth()->guard('web')->user();

        if ($loggedInUser === null) {
            return [];
        }
        $notifications = array_map(function ($notification) use ($loggedInUser) {
            $notification_belong_to_user = $notification->users()->wherePivot('user_id', $loggedInUser->id)->first();
            $notification->app_id = $notification_belong_to_user->pivot->app_id;
            $notification->created_at_human = $notification->created_at->locale('id')->diffForHumans();
            $notification->read_at = $notification_belong_to_user->pivot->read_at;
            return self::fromModel($notification);
        }, $notifications);

        $unread_notification = array_filter($notifications, function ($notification) {
            return $notification->read_at === null;
        });

        return [
            'unread_notification' => count($unread_notification),
            'detail' => $notifications
        ];
    }
}
