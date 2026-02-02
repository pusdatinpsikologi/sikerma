<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class InviteStaffNotification extends Notification implements ShouldQueue
{
    use Queueable;
    public $tries = 5;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct() {}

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
        $role_name = $notifiable->roles->first()->name;
        $mapped_role_name = null;
        if ($role_name === 'approver') {
            $mapped_role_name = 'Approver';
        }
        if ($role_name === 'supervisor') {
            $mapped_role_name = 'Supervisor';
        }
        if ($role_name === 'inisiator_eksekutor') {
            $mapped_role_name = 'Inisiator Eksekutor';
        }
        if ($role_name === 'eksekutor') {
            $mapped_role_name = 'Eksekutor';
        }

        return (new MailMessage)
            ->subject('Undangan bergabung ke Aplikasi SIKERMA')
            ->view('mail-template.invite-staff', [
                'name' => $notifiable->name,
                'role_name' => $mapped_role_name,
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
