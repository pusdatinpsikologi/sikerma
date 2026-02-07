<?php

namespace App\Listeners;

use App\Events\ActivityDeadlineEvent;
use App\Models\User;
use App\Notifications\ActivityDeadlineApproverNotification;
use App\Notifications\ActivityDeadlineNotification;

class ActivityDeadlineListener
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
    public function handle(ActivityDeadlineEvent $event): void
    {
        $activities = $event->activity;
        $delaySeconds = 0;

        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        foreach ($approvers as $approver) {
            // send to approver
            $approver->notify((new ActivityDeadlineApproverNotification($activities))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 2;
        }

        foreach ($activities as $activity) {
            $executor = $activity->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    $user->notify((new ActivityDeadlineNotification($activity))->delay(now()->addSeconds($delaySeconds)));
                    $delaySeconds += 2;
                }
            }
        }
    }
}
