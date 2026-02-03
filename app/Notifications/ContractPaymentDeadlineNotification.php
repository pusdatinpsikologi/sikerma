<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use App\Services\UtilService;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContractPaymentDeadlineNotification extends Notification implements ShouldQueue
{
    use Queueable;
    private $utils;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $payment, protected $contract, protected ?UtilService $util = null)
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
        $due_date = Carbon::parse($this->payment->due_date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');
        $subject = 'Jatuh Tempo Pembayaran untuk Kegiatan ' . $this->contract->name;

        preg_match('/\d+/', $this->payment->name, $match);
        $termin = $match[0];

        return (new MailMessage)
            ->subject($subject)
            ->view('mail-template.contract-payment-deadline', [
                'executor_name' => $notifiable->name,
                'activity_code' => $this->contract->code,
                'activity_name' => $this->contract->name,
                'termin' => $termin,
                'nominal' => $this->util->formatCurrency($this->payment->amount),
                'due_date' => $due_date,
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
