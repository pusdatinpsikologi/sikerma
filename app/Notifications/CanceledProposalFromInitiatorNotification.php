<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use App\Services\UtilService;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class CanceledProposalFromInitiatorNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $proposal, private UtilService $utilService) {}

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
        $deletedAt = Carbon::parse($this->proposal->updated_at)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y H:i');

        return (new MailMessage)
            ->subject('Pengajuan Usulan Telah Dibatalkan')
            ->view('mail-template.canceled-proposal-approver', [
                'approver_name' => $notifiable->name,
                'code' => $this->proposal->code,
                'cancel_time' => $deletedAt,
                'cooperation_name' => $this->proposal->cooperation_name,
                'cooperation_area' => $this->proposal->cooperation_area,
                'cooperation_activity' => $this->proposal->cooperation_activity,
                'funding_type' => $this->proposal->funding_type,
                'cooperation_value' => $this->utilService->formatCurrency($this->proposal->cooperation_value)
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
