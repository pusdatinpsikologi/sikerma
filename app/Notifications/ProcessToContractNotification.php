<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ProcessToContractNotification extends Notification implements ShouldQueue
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
        $proposal = $this->contract->proposalSubmission->first();
        $initiator = User::whereEmail($this->contract->created_by)->first();

        return (new MailMessage)
            ->subject('Kontrak Kerjasama Dibuat')
            ->view('mail-template.new-contract', [
                'receiver_name' => $notifiable->name,
                'initiator_name' => $initiator->name,
                'proposal_code' => $proposal->code,
                'contract_code' => $this->contract->code,
                'cooperation_name' => $this->contract->cooperation_name,
                'cooperation_area' => $this->contract->cooperation_area,
                'cooperation_activity' => $this->contract->cooperation_activity,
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
