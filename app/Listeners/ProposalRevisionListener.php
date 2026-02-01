<?php

namespace App\Listeners;

use App\Events\ProposalRevisionEvent;
use App\Notifications\ProposalRevisionNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ProposalRevisionListener implements ShouldQueue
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
            RateLimiter::attempt('resend-mail:proposal-revision' . $initiator->id, 2, function () use ($initiator, $proposal) {
                $initiator->notify(new ProposalRevisionNotification($proposal));
            }, 1);
        }
    }
}
