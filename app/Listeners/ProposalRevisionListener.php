<?php

namespace App\Listeners;

use App\Events\ProposalRevisionEvent;
use App\Notifications\ProposalRevisionNotification;

class ProposalRevisionListener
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
    public function handle(ProposalRevisionEvent $event): void
    {
        $proposal = $event->proposalSubmission;
        $initiator = $proposal->users()->where('email', $proposal->created_by)->first();

        if ($initiator) {
            $initiator->notify(new ProposalRevisionNotification($proposal));
        }
    }
}
