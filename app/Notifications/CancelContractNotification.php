<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class CancelContractNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $contract) {}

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
        $formattedDate = Carbon::parse($this->contract->finalization_deadline)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        return (new MailMessage)
            ->subject('Kontrak Kerja Sama Telah Dibatalkan')
            ->view('mail-template.canceled-contract', [
                'executor_name' => $notifiable->name,
                'contract_code' => $this->contract->code,
                'cooperation_name' => $this->contract->cooperation_name,
                'cooperation_area' => $this->contract->cooperation_area,
                'cooperation_activity' => $this->contract->cooperation_activity,
                'finalization_deadline' => $formattedDate,
                'latest_notes' => $this->contract->approvals->where('status', 'Dibatalkan')->last()->notes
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
