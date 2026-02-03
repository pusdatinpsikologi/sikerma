<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ApprovedProposalNotification extends Notification implements ShouldQueue
{
    use Queueable;


    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $proposal) {}

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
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
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Usulan Kerja Sama Disetujui')
            ->view('mail-template.approved-proposal', [
                'proposal_id' => $this->proposal->app_id,
                'initiator_name' => $notifiable->name,
                'code' => $this->proposal->code,
                'cooperation_name' => $this->proposal->cooperation_name,
                'cooperation_area' => $this->proposal->cooperation_area,
                'cooperation_activity' => $this->proposal->cooperation_activity,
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
