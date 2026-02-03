<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ProposalRevisionNotification extends Notification implements ShouldQueue
{
    use Queueable;
    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $proposal) {}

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
        $formattedDate = Carbon::parse($this->proposal->submission_response_deadline)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        return (new MailMessage)
            ->subject('Permintaan Revisi atas Usulan Kerja Sama')
            ->view('mail-template.revised-proposal-initiator', [
                'proposal_id' => $this->proposal->app_id,
                'initiator_name' => $notifiable->name,
                'code' => $this->proposal->code,
                'cooperation_name' => $this->proposal->cooperation_name,
                'cooperation_area' => $this->proposal->cooperation_area,
                'cooperation_activity' => $this->proposal->cooperation_activity,
                'submission_response_deadline' => $formattedDate,
                'latest_notes' => $this->proposal->approvals->where('status', 'Revisi')->last()->notes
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
