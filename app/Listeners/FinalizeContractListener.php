<?php

namespace App\Listeners;

use App\Events\FinalizeContractEvent;
use App\Notifications\FinalizeContractNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class FinalizeContractListener implements ShouldQueue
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
    public function handle(FinalizeContractEvent $event): void
    {
        $contract = $event->contract;
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        if ($executor) {
            foreach ($executor as $user) {
                RateLimiter::attempt('resend-mail:finalize-contract' . $user->id, 2, function () use ($user, $contract) {
                    $user->notify(new FinalizeContractNotification($contract));
                }, 1);
            }
        }
    }
}
