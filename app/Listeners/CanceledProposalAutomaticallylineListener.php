<?php

namespace App\Listeners;

use App\Events\CanceledProposalAutomaticallyEvent;
use App\Notifications\CanceledProposalAutomaticallyNotification;
use App\Notifications\CanceledProposalByInitiatorNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class CanceledProposalAutomaticallylineListener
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
    public function handle(CanceledProposalAutomaticallyEvent $event): void
    {
        $proposal = $event->proposal;
        $initiator = $proposal->users()->where('email', $proposal->created_by)->first();

        if ($initiator) {
            $initiator->notify(new CanceledProposalAutomaticallyNotification($proposal));
        }
    }
}
