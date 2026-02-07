<?php

namespace App\Listeners;

use App\Events\ContractEndedEvent;
use App\Models\User;
use App\Notifications\ContractEndedApproverNotification;
use App\Notifications\ContractEndedNotification;

class ContractEndedListener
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
        $delaySeconds = 0;

        // send to approver
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        foreach ($approvers as $approver) {
            // send to approver
            $approver->notify((new ContractEndedApproverNotification($contracts))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 2;
        }

        // send to executor
        foreach ($contracts as $contract) {
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            if ($executor) {
                foreach ($executor as $user) {
                    $user->notify((new ContractEndedNotification($contract))->delay(now()->addSeconds($delaySeconds)));
                    $delaySeconds += 2;
                }
            }
        }
    }
}
