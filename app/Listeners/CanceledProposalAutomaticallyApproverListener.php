<?php

namespace App\Listeners;

use App\Events\CanceledProposalAutomaticallyForApproverEvent;
use App\Models\User;
use App\Notifications\CancelProposalAutomaticallyApproverNotification;

class CanceledProposalAutomaticallyApproverListener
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
    public function handle(CanceledProposalAutomaticallyForApproverEvent $event): void
    {
        $proposals = $event->proposals;
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        $delaySeconds = 0;
        foreach ($approvers as $approver) {
            $approver->notify((new CancelProposalAutomaticallyApproverNotification($proposals))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 2;
        }
    }
}
