<?php

namespace App\Listeners;

use App\Events\ContractPaymentDeadlineEvent;
use App\Notifications\ContractPaymentDeadlineNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;

class ContractPaymentDeadlineListener implements ShouldQueue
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
        foreach ($payments as $payment) {
            $activity = $payment->cooperativeContract->activities->first();
            $activity->loadMissing('cooperativeContract');
            $contract = $activity->cooperativeContract;
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            Log::info("EXECUTOR PAYMENT", [
                'excexutor' => $executor
            ]);
            if ($executor) {
                foreach ($executor as $user) {
                    Log::info("EXECUTOR PAYMENT", [
                        'user' => $user
                    ]);
                    RateLimiter::attempt('resend-mail' . $user->id, 2, function () use ($user, $payment, $activity) {
                        $user->notify(new ContractPaymentDeadlineNotification($payment, $activity));
                    }, 1);
                }
            }
        }
    }
}
