<?php

namespace App\Listeners;

use App\Events\SubmittedProposalForInitiatorEvent;
use App\Notifications\SubmittedProposalForInitiatorNotification;

class SubmittedProposalForIniatiatorListener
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
            $initiator->notify(new SubmittedProposalForInitiatorNotification($proposal));
        }
    }
}
