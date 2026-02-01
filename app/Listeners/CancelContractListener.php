<?php

namespace App\Listeners;

use App\Events\CancelContractEvent;
use App\Notifications\CancelContractNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\RateLimiter;

class CancelContractListener implements ShouldQueue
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
    public function handle(CancelContractEvent $event): void
    {
        $contract = $event->contract;
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        if ($executor) {
            foreach ($executor as $user) {
                RateLimiter::attempt('resend-mail' . $user->id, 2, function () use ($user, $contract) {
                    $user->notify(new CancelContractNotification($contract));
                }, 1);
            }
        }
    }
}
