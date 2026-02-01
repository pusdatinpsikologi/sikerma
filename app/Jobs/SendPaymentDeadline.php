<?php

namespace App\Jobs;

use App\Events\ContractPaymentDeadlineEvent;
use App\Models\ContractPaymentTerm;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;
use Illuminate\Support\Facades\Log;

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
     * Get the middleware the job should pass through.
     *
     * @return array<int, object>
     */
    public function middleware(): array
    {
        return [new RateLimited('resend-mail')];
    }

    public function createNotificationForExecutorAndApprover($activity, $actor_ids, $payment_due_date)
    {
        $due_date = Carbon::parse($payment_due_date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        $notification = Notification::create([
            'type' => 'Pembayaran akan Jatuh Tempo',
            'title' => '<b>Pembayaran akan Jatuh Tempo</b>',
            'body' => "Pembayaran untuk Kegiatan <b>$activity->name<b/> dengan ID Kegiatan <b>$activity->code</b> akan Jatuh Tempo pada $due_date. Segera selesaikan pembayaran",
            'created_by' => "system",
        ]);
        Log::info("FROM DEADLIN notificationE======", $notification);
        $notification->users()->attach($actor_ids, ['created_by' => "system"]);
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $jakartaToday = now('Asia/Jakarta')->startOfDay();

        $all_payment = ContractPaymentTerm::with(['cooperativeContract.activities', 'cooperativeContract.approvals'])
            ->whereNull('paid_amount')
            ->whereNull('deleted_at')
            ->get();

        Log::info("FROM DEADLINE======", [
            'all_payment' => $all_payment,
        ]);

        $paymentWithThreeDayBeforeDeadline = [];
        $paymentWithTwoDayBeforeDeadline = [];
        $paymentWithOneDayBeforeDeadline = [];
        $paymentWithDeadlineToday = [];
        foreach ($all_payment as $payment) {
            $deadline = Carbon::parse($payment->due_date)
                ->timezone('Asia/Jakarta')
                ->startOfDay();

            $executor = $payment->cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            $approver = User::where('email', $payment->cooperativeContract->approvals->last()->approver_email)->first();

            $actor_ids = [];
            foreach ($executor as $user) {
                $actor_ids[] = $user->id;
            }
            array_push($actor_ids, $approver->id);

            $daysUntilDeadline = $jakartaToday->diffInDays($deadline, false);
            Log::info("FROM DEADLINE======", [
                'deadline' => $deadline,
            ]);
            $activity = $payment->cooperativeContract->activities->first();

            if ($activity !== null) {
                switch ($daysUntilDeadline) {
                    case 3:
                        $this->createNotificationForExecutorAndApprover($activity, $actor_ids, $payment->due_date);
                        $paymentWithThreeDayBeforeDeadline[] = $payment;
                        break;
                    case 2:
                        $this->createNotificationForExecutorAndApprover($activity, $actor_ids, $payment->due_date);
                        $paymentWithTwoDayBeforeDeadline[] = $payment;
                        break;
                    case 1:
                        $this->createNotificationForExecutorAndApprover($activity, $actor_ids, $payment->due_date);
                        $paymentWithOneDayBeforeDeadline[] = $payment;
                        break;
                    case 0:
                        $due_date = Carbon::parse($payment->due_date)
                            ->timezone('Asia/Jakarta')
                            ->format('d/m/Y');

                        $notification = Notification::create([
                            'type' => 'Jatuh Tempo Pembayaran',
                            'title' => '<b>Jatuh Tempo Pembayaran</b>',
                            'body' => "Jatuh Tempo Pembayaran untuk Kegiatan <b>$activity->name</b> dengan ID Kegiatan <b>$activity->code</b> pada $due_date. Segera selesaikan pembayaran",
                            'created_by' => "system",
                        ]);
                        $notification->users()->attach($actor_ids, ['created_by' => "system"]);
                        $paymentWithDeadlineToday[] = $payment;
                        break;
                }
            }
        }

        Log::info("THIRD DAY BEFORE DEADLINE======", [
            'paymentWithThreeDayBeforeDeadline' => $paymentWithThreeDayBeforeDeadline,
        ]);
        Log::info("SECOND DAY BEFORE DEADLINE======", [
            'paymentWithTwoDayBeforeDeadline' => $paymentWithTwoDayBeforeDeadline,
        ]);
        Log::info("FIRST DAY BEFORE DEADLINE======", [
            'paymentWithOneDayBeforeDeadline' => $paymentWithOneDayBeforeDeadline,
        ]);
        Log::info("DEADLINE TODAY======", [
            'paymentWithDeadlineToday' => $paymentWithDeadlineToday,
        ]);

        // Send events with the actual deadline dates
        if (!empty($paymentWithThreeDayBeforeDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithThreeDayBeforeDeadline,
                $jakartaToday->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($paymentWithTwoDayBeforeDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithTwoDayBeforeDeadline,
                $jakartaToday->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($paymentWithOneDayBeforeDeadline)) {
            event(new ContractPaymentDeadlineEvent(
                $paymentWithOneDayBeforeDeadline,
                $jakartaToday->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($paymentWithDeadlineToday)) {
            event(new ContractPaymentDeadlineEvent($paymentWithDeadlineToday, $jakartaToday->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
