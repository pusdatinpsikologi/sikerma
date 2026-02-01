<?php

namespace App\Listeners;

use App\Events\ContractDeadlineHPlusEvent;
use App\Notifications\ContractDeadlineHPlusNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ContractDeadlineHPlusListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ContractDeadlineHPlusEvent $event): void
    {
        $contracts = $event->contract;
        foreach ($contracts as $contract) {
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    RateLimiter::attempt('resend-mail:contract-deadline-h++' . $user->id, 2, function () use ($user, $contract) {
                        $user->notify(new ContractDeadlineHPlusNotification($contract));
                    }, 1);
                }
            }
        }
    }
}
