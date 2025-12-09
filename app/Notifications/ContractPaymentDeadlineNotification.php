<?php

namespace App\Notifications;

use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContractPaymentDeadlineNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $activity) {}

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
        $paymentNotPaid = $this->activity->cooperativeContract->paymentTerms->where('status', 'Belum Lunas')->first();
        $due_date = Carbon::parse($paymentNotPaid->due_date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');
        $subject = 'Jatuh Tempo Pembayaran untuk Kegiatan' . $this->activity->name;

        preg_match('/\d+/', $paymentNotPaid->name, $match);
        $termin = $match[0];

        return (new MailMessage)
            ->subject($subject)
            ->view('mail-template.contract-payment-deadline', [
                'executor_name' => $notifiable->name,
                'activity_code' => $this->activity->code,
                'activity_name' => $this->activity->name,
                'termin' => $termin,
                'nominal' => $paymentNotPaid->amount,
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
