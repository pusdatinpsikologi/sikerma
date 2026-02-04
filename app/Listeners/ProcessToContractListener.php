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
        $roleName = $event->role;
        $loggedInUserId = $event->loggedInUserId;


        // send notification to initiator
        $initiator = User::whereEmail($contract->proposalSubmission->users()->wherePivot('status', 'original initiator')->first()->email)->first();
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();
        $delaySeconds = 0;

        if ($roleName === 'approver') {
            if ($initiator->id === $loggedInUserId) {
                $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
                foreach ($executor as $user) {
                    $user->notify((new ProcessToContractNotification($contract))->delay(now()->addSeconds($delaySeconds)));
                    $delaySeconds += 1;
                }
            } else {
                $initiator->notify(new ProcessToContractNotification($contract));
            }
        }

        if ($roleName === 'inisiator_eksekutor' || $roleName === 'eksekutor') {
            foreach ($approvers as $approver) {
                $approver->notify((new ProcessToContractNotification($contract))->delay(now()->addSeconds($delaySeconds)));
                $delaySeconds += 1;
            }
        }
    }
}
