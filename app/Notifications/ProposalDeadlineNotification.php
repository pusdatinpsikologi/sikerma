<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ProposalDeadlineNotification extends Notification implements ShouldQueue
{
    use Queueable;
    public $tries = 5;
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

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $mappedProposals = array_map(function ($proposal) {
            return [
                'code' => $proposal->code,
                'cooperation_name' => $proposal->cooperation_name,
                'cooperation_area' => $proposal->cooperation_area,
                'cooperation_activity' => $proposal->cooperation_activity,
                'latest_status' => $proposal->latest_status
            ];
        }, $this->proposal);

        return (new MailMessage)
            ->subject('Usulan Kerja Sama Memasuki Tenggat Waktu')
            ->view('mail-template.proposal-deadline', [
                'approver_name' => $notifiable->name,
                'proposals' => $mappedProposals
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
