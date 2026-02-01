<?php

namespace App\Listeners;

use App\Events\CanceledProposalAutomaticallyEvent;
use App\Notifications\CanceledProposalAutomaticallyNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class CanceledProposalAutomaticallylineListener implements ShouldQueue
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
            RateLimiter::attempt('resend-mail:canceled-proposal-automatically' . $initiator->id, 2, function () use ($initiator, $proposal) {
                $initiator->notify(new CanceledProposalAutomaticallyNotification($proposal));
            }, 1);
        }
    }
}
