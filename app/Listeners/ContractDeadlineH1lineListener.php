<?php

namespace App\Listeners;

use App\Events\ContractDeadlineH1Event;
use App\Notifications\ContractDeadlineH1Notification;

class ContractDeadlineH1lineListener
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
        $delaySeconds = 0;

        // send to executor
        foreach ($contracts as $contract) {
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    $user->notify((new ContractDeadlineH1Notification($contract, $event->deadline))->delay(now()->addSeconds($delaySeconds)));
                    $delaySeconds += 1;
                }
            }
        }
    }
}
