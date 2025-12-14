<?php

namespace App\Notifications;

use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ProposalDeadlineH1Notification extends Notification
{
    use Queueable;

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
        $oneDayBefore = Carbon::parse($this->proposal[0]->submission_response_deadline)
            ->setTimezone('Asia/Jakarta')
            ->subDay()
            ->endOfDay()
            ->format('d/m/Y');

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
            ->subject('Reminder! Usulan Kerja Sama Mendekati Tenggat Waktu')
            ->view('mail-template.proposal-deadline-min-h1', [
                'approver_name' => $notifiable->name,
                'one_day_before' => $oneDayBefore,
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
