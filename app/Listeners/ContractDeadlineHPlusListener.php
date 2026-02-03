<?php

namespace App\Listeners;

use App\Events\ContractDeadlineHPlusEvent;
use App\Notifications\ContractDeadlineHPlusNotification;

class ContractDeadlineHPlusListener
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
        $delaySeconds = 0;
        if ($contracts) {
            foreach ($contracts as $contract) {
                $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
                if ($executor) {
                    foreach ($executor as $user) {
                        $user->notify((new ContractDeadlineHPlusNotification($contract))
                            ->delay(now()->addSeconds($delaySeconds)));
                        $delaySeconds += 1;
                    }
                }
            }
        }
    }
}
