<?php

namespace App\Listeners;

use App\Events\FinalizeContractEvent;
use App\Notifications\FinalizeContractNotification;

class FinalizeContractListener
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
    public function handle(FinalizeContractEvent $event): void
    {
        $contract = $event->contract;
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        $delaySeconds = 0;
        if ($executor) {
            foreach ($executor as $user) {
                $user->notify((new FinalizeContractNotification($contract))->delay(now()->addSeconds($delaySeconds)));
                $delaySeconds += 1;
            }
        }
    }
}
