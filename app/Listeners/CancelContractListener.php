<?php

namespace App\Listeners;

use App\Events\CancelContractEvent;
use App\Notifications\CancelContractNotification;

class CancelContractListener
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
    public function handle(CancelContractEvent $event): void
    {
        $contract = $event->contract;
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        $delaySeconds = 0;

        if ($executor) {
            foreach ($executor as $user) {
                $user->notify((new CancelContractNotification($contract))->delay(now()->addSeconds($delaySeconds)));
                $delaySeconds += 2;
            }
        }
    }
}
