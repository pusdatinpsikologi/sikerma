<?php

namespace App\Listeners;

use App\Events\ApprovedProposalEvent;
use App\Notifications\ApprovedProposalNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ApprovedProposalListener implements ShouldQueue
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
            RateLimiter::attempt('resend-mail:approved-proposal' . $initiator->id, 2, function () use ($initiator, $proposal) {
                $initiator->notify(new ApprovedProposalNotification($proposal));
            }, 1);
        }
    }
}
