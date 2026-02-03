<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ActivityDeadlineApproverNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];


    /**
     * Create a new notification instance.
     */
    public function __construct(protected $activities)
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


        $mappedActivities = array_map(function ($activity) {
            $endDate = Carbon::parse($activity->end_date)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y');

            return [
                'code' => $activity->code,
                'name' => $activity->name,
                'partner' => $activity->partner === null ? 'Civitas' : $activity->partner->name,
                'end_date' => $endDate
            ];
        }, $this->activities);

        return (new MailMessage())
            ->subject('Reminder! Kegiatan Deadline')
            ->view('mail-template.activity-deadline-approver', [
                'approver_name' => $notifiable->name,
                'activities' => $mappedActivities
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
