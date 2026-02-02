<?php

namespace App\Listeners;

use App\Events\CanceledProposalByInitiatorEvent;
use App\Notifications\CanceledProposalByInitiatorNotification;

class CanceledProposalByIniatiatorListener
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
            $initiator->notify(new CanceledProposalByInitiatorNotification($proposal));
        }
    }
}
