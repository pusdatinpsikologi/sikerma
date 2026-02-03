<?php

namespace App\Listeners;

use App\Events\ActivityDeadlineH1Event;
use App\Notifications\ActivityDeadlineH1Notification;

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
        $delaySeconds = 0;


        foreach ($activity as $activity) {
            $executor = $activity->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    $user->notify((new ActivityDeadlineH1Notification($activity))->delay(now()->addSeconds($delaySeconds)));
                    $delaySeconds += 1;
                }
            }
        }
    }
}
