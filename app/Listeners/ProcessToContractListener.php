<?php

namespace App\Listeners;

use App\Events\ProcessToContractEvent;
use App\Models\User;
use App\Notifications\ProcessToContractNotification;

class ProcessToContractListener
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

        $initiator->notify(new ProcessToContractNotification($contract));
        $approver->notify(new ProcessToContractNotification($contract));
    }
}
