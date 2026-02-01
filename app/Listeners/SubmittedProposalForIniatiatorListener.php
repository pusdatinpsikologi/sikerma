<?php

namespace App\Listeners;

use App\Events\SubmittedProposalForInitiatorEvent;
use App\Notifications\SubmittedProposalForInitiatorNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class SubmittedProposalForIniatiatorListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(SubmittedProposalForInitiatorEvent $event): void
    {
        $proposal = $event->proposalSubmission;
        $initiator = $proposal->users()->where('email', $proposal->created_by)->first();

        if ($initiator) {
            RateLimiter::attempt('resend-mail:submitted-proposal-for-initiator' . $initiator->id, 2, function () use ($initiator, $proposal) {
                $initiator->notify(new SubmittedProposalForInitiatorNotification($proposal));
            }, 1);
        }
    }
}
