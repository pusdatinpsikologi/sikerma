<?php

namespace App\Listeners;

use App\Events\SubmittedProposalForApproverEvent;
use App\Models\User;
use App\Notifications\SubmittedProposalForApproverNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class SubmittedProposalForApproverListener implements ShouldQueue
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

        RateLimiter::attempt('resend-mail:submitted-proposal-for-approver' . $approver_user->id, 2, function () use ($approver_user, $proposals) {
            $approver_user->notify(new SubmittedProposalForApproverNotification($proposals));
        }, 1);
    }
}
