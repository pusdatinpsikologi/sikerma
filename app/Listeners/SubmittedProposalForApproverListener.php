<?php

namespace App\Listeners;

use App\Events\SubmittedProposalForApproverEvent;
use App\Models\User;
use App\Notifications\SubmittedProposalForApproverNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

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
        $approver = $proposals[0]->approvals->whereIn('status', ['Menunggu Persetujuan', 'Revisi'])->last()->approver_email;
        $approver_user = User::where('email', $approver)->first();
        $approver_user->notify(new SubmittedProposalForApproverNotification($proposals));
    }
}
