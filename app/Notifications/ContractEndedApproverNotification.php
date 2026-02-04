<?php

namespace App\Notifications;

use App\Http\Middleware\ResendMiddleware;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContractEndedApproverNotification extends Notification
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
            $formattedDate = Carbon::parse($contract->end_date)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y');
            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->first();
            $partner = $executor?->partner === null ? 'Civitas' : $executor?->partner->name;
            return [
                'code' => $contract->code,
                'cooperation_name' => $contract->cooperation_name,
                'partner_name' => $partner,
                'end_date' => $formattedDate,
            ];
        }, $this->contracts);

        return (new MailMessage)
            ->subject('Kontrak Kerja Sama Segera Berakhir')
            ->view('mail-template.contract-ended-approver', [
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
