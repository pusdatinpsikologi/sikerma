<?php

namespace App\Listeners;

use App\Events\ContractPaymentDeadlineEvent;
use App\Models\User;
use App\Notifications\ContractPaymentDeadlineApproverNotification;
use App\Notifications\ContractPaymentDeadlineNotification;

class ContractPaymentDeadlineListener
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
    public function handle(ContractPaymentDeadlineEvent $event): void
    {
        $payments = $event->payments;
        $delaySeconds = 0;

        // send to approver
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        foreach ($approvers as $approver) {
            // send to approver
            $approver->notify((new ContractPaymentDeadlineApproverNotification($payments)->delay(now()->addSeconds($delaySeconds))));
            $delaySeconds += 2;
        }

        foreach ($payments as $payment) {
            $activity = $payment->cooperativeContract->activities->first();
            $activity->loadMissing('cooperativeContract');
            $contract = $activity->cooperativeContract;
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();

            foreach ($executor as $user) {
                $user->notify((new ContractPaymentDeadlineNotification($payment, $activity))->delay(now()->addSeconds($delaySeconds)));
                $delaySeconds += 2;
            }
        }
    }
}
