<?php

namespace App\Listeners;

use App\Events\CanceledProposalFromInitiatorEvent;
use App\Models\User;
use App\Notifications\CanceledProposalFromInitiatorNotification;
use App\Services\UtilService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class CanceledProposalFromInitiatorListener implements ShouldQueue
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
            RateLimiter::attempt('resend-mail:canceled-proposal-from-initiator' . $approver_profile->id, 2, function () use ($approver_profile, $proposal) {
                $approver_profile->notify(new CanceledProposalFromInitiatorNotification($proposal, $this->utilService));
            }, 1);
        }
    }
}
