<?php

namespace App\Listeners;

use App\Events\CanceledProposalByInitiatorEvent;
use App\Notifications\CanceledProposalByInitiatorNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class CanceledProposalByIniatiatorListener implements ShouldQueue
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
    public function handle(CanceledProposalByInitiatorEvent $event): void
    {
        $proposal = $event->proposalSubmission;
        $initiator = $proposal->users()->where('email', $proposal->created_by)->first();

        if ($initiator) {
            RateLimiter::attempt('resend-mail:canceled-proposal-by-initiator' . $initiator->id, 2, function () use ($initiator, $proposal) {
                $initiator->notify(new CanceledProposalByInitiatorNotification($proposal));
            }, 1);
        }
    }
}
