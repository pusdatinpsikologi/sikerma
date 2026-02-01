<?php

namespace App\Listeners;

use App\Events\ProcessToContractEvent;
use App\Models\User;
use App\Notifications\ProcessToContractNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ProcessToContractListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ProcessToContractEvent $event): void
    {
        $contract = $event->contract;
        // send notification to initiator
        $initiator = User::whereEmail($contract->created_by)->first();
        $approver = User::whereEmail($contract->approvals->first()->approver_email)->first();

        RateLimiter::attempt('resend-mail:process-to-contract-initiator' . $initiator->id, 2, function () use ($initiator, $contract) {
            $initiator->notify(new ProcessToContractNotification($contract));
        }, 1);

        RateLimiter::attempt('resend-mail:process-to-contract-approver' . $approver->id, 2, function () use ($approver, $contract) {
            $approver->notify(new ProcessToContractNotification($contract));
        }, 1);
    }
}
