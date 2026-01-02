<?php

namespace App\Jobs;

use App\Events\ContractPaymentDeadlineEvent;
use App\Models\ContractPaymentTerm;
use App\Models\Notification;
use App\Models\User;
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

    public function createNotificationForExecutorAndApprover($activity, $actor_ids, $payment_due_date)
    {
        $due_date = Carbon::parse($payment_due_date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        $notification = Notification::create([
            'type' => 'Jatuh Tempo Pembayaran',
            'title' => '<b>Jatuh Tempo Pembayaran</b>',
            'body' => "Jatuh Tempo Pembayaran untuk Kegiatan <b>$activity->name</b> dengan ID Kegiatan <b>$activity->code</b> pada $due_date. Segera selesaikan pembayaran",
            'created_by' => "system",
        ]);
        $notification->users()->attach($actor_ids, ['created_by' => "system"]);
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $today = Carbon::today('Asia/Jakarta');
        $all_payment = ContractPaymentTerm::with('cooperativeContract.activities')
            ->where('status', 'Belum Lunas')
            ->whereRaw(
                "(due_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date < ?",
                [$today->toDateString()]
            )
            ->get()
            ->all();

        $paymentWithOneDayAfterDeadline = [];
        $paymentWithTwoDayAfterDeadline = [];
        $paymentWithThreeDayAfterDeadline = [];
        foreach ($all_payment as $payment) {
            $deadline = Carbon::parse($payment->due_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $executor = $payment->cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            $approver = User::where('email', $payment->cooperativeContract->approvals->last()->approver_email)->first();

            $actor_ids = [];
            foreach ($executor as $user) {
                $actor_ids[] = $user->id;
            }
            array_push($actor_ids, $approver->id);

            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $this->createNotificationForExecutorAndApprover($payment->cooperativeContract->activities->first(), $actor_ids, $payment->due_date);
                    $paymentWithOneDayAfterDeadline[] = $payment;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($payment->cooperativeContract->activities->first(), $actor_ids, $payment->due_date);
                    $paymentWithTwoDayAfterDeadline[] = $payment;
                    break;
                case 3:
                    $this->createNotificationForExecutorAndApprover($payment->cooperativeContract->activities->first(), $actor_ids, $payment->due_date);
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
