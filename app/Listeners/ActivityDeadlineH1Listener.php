<?php

namespace App\Listeners;

use App\Events\ActivityDeadlineH1Event;
use App\Notifications\ActivityDeadlineH1Notification;
use Illuminate\Support\Facades\RateLimiter;

class ActivityDeadlineH1Listener
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(ActivityDeadlineH1Event $event): void
    {
        $activity = $event->activity;
        foreach ($activity as $activity) {
            $executor = $activity->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    RateLimiter::attempt('resend-mail:activity-deadline-h1', 2, function () use ($user, $activity) {
                        $user->notify(new ActivityDeadlineH1Notification($activity));
                    }, 1);
                }
            }
        }
    }
}
