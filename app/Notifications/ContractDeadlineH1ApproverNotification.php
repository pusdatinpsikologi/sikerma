<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContractDeadlineH1ApproverNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public $tries = 10;
    public $timeout = 120;
    public $backoff = [5, 30, 60];

    /**
     * Create a new notification instance.
     */
    public function __construct(protected $contracts)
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
        $mappedContract = array_map(function ($contract) {
            $formattedDate = Carbon::parse($contract->finalization_deadline)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y');

            $latest_notest = $contract->documents()->latest();
            return [
                'code' => $contract->code,
                'cooperation_name' => $contract->cooperation_name,
                'finalization_deadline' => $formattedDate,
                'notes' => $latest_notest->first()?->notes ?? 'Belum ada catatan',
            ];
        }, $this->contracts);

        return (new MailMessage)
            ->subject('Reminder! Kontrak Kerja Sama Mendekati Tenggat Waktu Finalisasi')
            ->view('mail-template.contract-deadline-min-h1-approver', [
                'approver_name' => $notifiable->name,
                'contracts' => $mappedContract,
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
