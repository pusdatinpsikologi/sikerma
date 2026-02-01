<?php

namespace App\Listeners;

use App\Events\RejectedProposalEvent;
use App\Notifications\RejectedProposalNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class RejectedProposalListener implements ShouldQueue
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
            RateLimiter::attempt('resend-mail:rejected-proposal' . $initiator->id, 2, function () use ($initiator, $proposal) {
                $initiator->notify(new RejectedProposalNotification($proposal));
            }, 1);
        }
    }
}
