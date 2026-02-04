<?php

namespace App\Listeners;

use App\Events\SubmittedProposalForApproverEvent;
use App\Models\User;
use App\Notifications\SubmittedProposalForApproverNotification;

class SubmittedProposalForApproverListener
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
    public function handle(SubmittedProposalForApproverEvent $event): void
    {
        $proposals = $event->proposals;
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        $delaySeconds = 0;
        foreach ($approvers as $approver) {
            $approver->notify((new SubmittedProposalForApproverNotification($proposals))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 1;
        }
    }
}
