<?php

namespace App\Listeners;

use App\Events\FinalContractEvent;
use App\Notifications\FinalContractNotification;

class FinalContractListener
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(FinalContractEvent $event): void
    {
        $contract = $event->contract;
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        $delaySeconds = 0;

        if ($executor) {
            foreach ($executor as $user) {
                $user->notify((new FinalContractNotification($contract))->delay(now()->addSeconds($delaySeconds)));
                $delaySeconds += 2;
            }
        }
    }
}
