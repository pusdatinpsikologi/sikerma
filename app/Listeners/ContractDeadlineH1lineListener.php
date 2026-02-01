<?php

namespace App\Listeners;

use App\Events\ContractDeadlineH1Event;
use App\Notifications\ContractDeadlineH1Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ContractDeadlineH1lineListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ContractDeadlineH1Event $event): void
    {
        $contracts = $event->contract;

        // send to executor
        foreach ($contracts as $contract) {
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    RateLimiter::attempt('resend-mail:contract-deadline-h1' . $user->id, 2, function () use ($user, $contract, $event) {
                        $user->notify(new ContractDeadlineH1Notification($contract, $event->deadline));
                    }, 1);
                }
            }
        }
    }
}
