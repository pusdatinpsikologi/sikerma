<?php

namespace App\Listeners;

use App\Events\ContractPaymentDeadlineEvent;
use App\Notifications\ContractPaymentDeadlineNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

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
        $activity = $event->activity;
        $executor = $activity->users()->wherePivot('status', 'executor from original initiator')->get()->all();
        if ($executor) {
            foreach ($executor as $user) {
                $user->notify(new ContractPaymentDeadlineNotification($activity));
            }
        }
    }
}
