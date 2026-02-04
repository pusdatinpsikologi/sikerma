<?php

namespace App\Listeners;

use App\Events\ContractDeadlineH1Event;
use App\Models\User;
use App\Notifications\ContractDeadlineH1ApproverNotification;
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

        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        foreach ($approvers as $approver) {
            // send to approver
            $approver->notify((new ContractDeadlineH1ApproverNotification($contracts))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 1;
        }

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
