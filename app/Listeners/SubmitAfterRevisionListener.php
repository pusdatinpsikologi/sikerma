<?php

namespace App\Listeners;

use App\Events\SubmitAfterRevisionEvent;
use App\Models\User;
use App\Notifications\SubmitAfterRevisionNotification;
use App\Services\UtilService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class SubmitAfterRevisionListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct(private UtilService $utilService) {}

    /**
     * Handle the event.
     */
    public function handle(SubmitAfterRevisionEvent $event): void
    {
        $proposal = $event->proposalSubmission;
        $approver = $proposal->approvals->where('status', 'Revisi')->last()->approver_email;
        $approver_name = User::where('email', $approver)->first();

        if ($approver) {
            RateLimiter::attempt('resend-mail:submit-after-revision' . $approver_name->id, 2, function () use ($approver_name, $proposal) {
                $approver_name->notify(new SubmitAfterRevisionNotification($proposal, $this->utilService));
            }, 1);
        }
    }
}
