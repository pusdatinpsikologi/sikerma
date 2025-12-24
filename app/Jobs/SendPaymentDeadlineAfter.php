<?php

namespace App\Jobs;

use App\Events\ContractPaymentDeadlineEvent;
use App\Models\ContractPaymentTerm;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendPaymentDeadlineAfter implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $today = Carbon::today('Asia/Jakarta');
        $all_payment = ContractPaymentTerm::with('cooperativeContract.activities')
            ->whereDate('due_date', '<', $today)
            ->get()
            ->all();

        $paymentWithOneDayAfterDeadline = [];
        $paymentWithTwoDayAfterDeadline = [];
        $paymentWithThreeDayAfterDeadline = [];
        foreach ($all_payment as $payment) {
            $deadline = Carbon::parse($payment->due_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $paymentWithOneDayAfterDeadline[] = $payment;
                    break;
                case 2:
                    $paymentWithTwoDayAfterDeadline[] = $payment;
                    break;
                case 3:
                    $paymentWithThreeDayAfterDeadline[] = $payment;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($paymentWithOneDayAfterDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithOneDayAfterDeadline
            ));
        }
        if (!empty($paymentWithTwoDayAfterDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithTwoDayAfterDeadline
            ));
        }
        if (!empty($paymentWithThreeDayAfterDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithThreeDayAfterDeadline
            ));
        }
    }
}
