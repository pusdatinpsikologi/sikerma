<?php

namespace App\Listeners;

use App\Events\FinalContractEvent;
use App\Notifications\FinalContractNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class FinalContractListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(FinalContractEvent $event): void
    {
        $contract = $event->contract;
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        if ($executor) {
            foreach ($executor as $user) {
                RateLimiter::attempt('resend-mail:final-contract' . $user->id, 2, function () use ($user, $contract) {
                    $user->notify(new FinalContractNotification($contract));
                }, 1);
            }
        }
    }
}
