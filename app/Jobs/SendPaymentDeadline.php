<?php

namespace App\Jobs;

use App\Events\ContractPaymentDeadlineEvent;
use App\Models\ContractPaymentTerm;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendPaymentDeadline implements ShouldQueue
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
        $all_payment = ContractPaymentTerm::with('cooperativeContract.activities')
            ->where('paid_amount', '=', null)->get();
        $today = Carbon::today('Asia/Jakarta');

        $paymentWithThreeDayBeforeDeadline = [];
        $paymentWithTwoDayBeforeDeadline = [];
        $paymentWithOneDayBeforeDeadline = [];
        $paymentWithDeadlineToday = [];
        foreach ($all_payment as $payment) {
            $deadline = Carbon::parse($payment->due_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $paymentWithThreeDayBeforeDeadline[] = $payment;
                    break;
                case 2:
                    $paymentWithTwoDayBeforeDeadline[] = $payment;
                    break;
                case 1:
                    $paymentWithOneDayBeforeDeadline[] = $payment;
                    break;
                case 0:
                    $paymentWithDeadlineToday[] = $payment;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($paymentWithThreeDayBeforeDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithThreeDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($paymentWithTwoDayBeforeDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithTwoDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($paymentWithOneDayBeforeDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithOneDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($paymentWithDeadlineToday)) {
            event(new ContractPaymentDeadlineEvent($paymentWithDeadlineToday, $today->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
