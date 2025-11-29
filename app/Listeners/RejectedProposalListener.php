<?php

namespace App\Listeners;

use App\Events\RejectedProposalEvent;
use App\Notifications\RejectedProposalNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class RejectedProposalListener
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(RejectedProposalEvent $event): void
    {
        $proposal = $event->proposal;
        $initiator = $proposal->users->where('email', $proposal->created_by)->first();

        if ($initiator) {
            $initiator->notify(new RejectedProposalNotification($proposal));
        }
    }
}
