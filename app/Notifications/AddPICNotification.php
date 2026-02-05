<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class AddPICNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct()
    {
        //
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
        $initiator = User::where('email', $notifiable->created_by)->first()->name;
        $notifiable->loadMissing('partner');
        $partner_name = $notifiable->partner?->name;
        return (new MailMessage)
            ->subject('Undangan bergabung ke Aplikasi SIKERMA')
            ->view('mail-template.add-pic', [
                'pic_name' => $notifiable->name,
                'initiator_name' => $initiator,
                'partner_name' => $partner_name,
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
