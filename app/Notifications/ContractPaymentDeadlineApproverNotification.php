<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use App\Services\UtilService;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContractPaymentDeadlineApproverNotification extends Notification implements ShouldQueue
{
    use Queueable;
    private $utils;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];


    public function __construct(protected $payments, protected ?UtilService $util = null)
    {
        $this->util = $util ?? new UtilService();
    }

    public function middleware()
    {
        return [
            new ResendMiddleware
        ];
    }

    public function retryUntil()
    {
        return now()->addHours(24);
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $mappedPayment = array_map(function ($payment) {
            $due_date = Carbon::parse($payment->due_date)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y');

            $activity = $payment->cooperativeContract->activities->first();
            $partner = $activity?->partner?->name ?? 'Civitas';

            return [
                'activity_code' => $activity->code,
                'activity_name' => $activity->name,
                'partner_name' => $partner,
                'termin' => $payment->name,
                'nominal' => $this->util->formatCurrency($payment->amount),
                'due_date' => $due_date,
            ];
        }, $this->payments);

        return (new MailMessage)
            ->subject('Jatuh Tempo Pembayaran untuk Kegiatan')
            ->view('mail-template.contract-payment-deadline-approver', [
                'approver_name' => $notifiable->name,
                'payments' => $mappedPayment,
            ]);
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
