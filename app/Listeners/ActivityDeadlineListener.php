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
        $approver = $activities[0]->cooperativeContract->approvals->whereIn('status', ['Active', 'Berakhir'])->last()->approver_email;
        $approver_name = User::where('email', $approver)->first();
        $delaySeconds = 0;

        if ($approver_name) {
            $approver_name->notify(new ActivityDeadlineApproverNotification($activities));
        }

        foreach ($activities as $activity) {
            $executor = $activity->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    $user->notify((new ActivityDeadlineNotification($activity))->delay(now()->addSeconds($delaySeconds)));
                    $delaySeconds += 1;
                }
            }
        }
    }
}
