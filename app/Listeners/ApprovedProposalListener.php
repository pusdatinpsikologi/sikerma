<?php

namespace App\Listeners;

use App\Events\ApprovedProposalEvent;
use App\Notifications\ApprovedProposalNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class ApprovedProposalListener
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ApprovedProposalEvent $event): void
    {
        $proposal = $event->proposal;
        $initiator = $proposal->users->where('email', $proposal->created_by)->first();

        if ($initiator) {
            $initiator->notify(new ApprovedProposalNotification($proposal));
        }
    }
}
