<?php

namespace App\Listeners;

use App\Events\CanceledProposalFromInitiatorEvent;
use App\Models\User;
use App\Notifications\CanceledProposalFromInitiatorNotification;
use App\Services\UtilService;

class CanceledProposalFromInitiatorListener
{
    /**
     * Create the event listener.
     */
    public function __construct(private UtilService $utilService)
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(CanceledProposalFromInitiatorEvent $event): void
    {
        $proposal = $event->proposal;
        $approver = $proposal->approvals->whereIn('status', ['Menunggu Persetujuan', 'Revisi'])->last()->approver_email;
        $approver_profile = User::where('email', $approver)->first();

        if ($approver) {
            $approver_profile->notify(new CanceledProposalFromInitiatorNotification($proposal, $this->utilService));
        }
    }
}
