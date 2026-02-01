<?php

namespace App\Listeners;

use App\Events\ContractEndedEvent;
use App\Notifications\ContractEndedNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ContractEndedListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ContractEndedEvent $event): void
    {
        $contracts = $event->contract;
        // send to executor
        foreach ($contracts as $contract) {
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    RateLimiter::attempt('resend-mail:contract-ended' . $user->id, 2, function () use ($user, $contract) {
                        $user->notify(new ContractEndedNotification($contract));
                    }, 1);
                }
            }
        }
    }
}
