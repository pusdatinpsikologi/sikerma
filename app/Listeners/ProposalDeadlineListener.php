<?php

namespace App\Listeners;

use App\Events\ProposalDeadlineEvent;
use App\Models\User;
use App\Notifications\ProposalDeadlineNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ProposalDeadlineListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ProposalDeadlineEvent $event): void
    {
        $list_of_proposal = $event->proposal;
        if (!empty($list_of_proposal)) {
            $approver = $list_of_proposal[0]->approvals->whereIn('status', ['Menunggu Persetujuan', 'Revisi'])->last()->approver_email;
            $approver_name = User::where('email', $approver)->first();
            if ($approver_name) {
                RateLimiter::attempt('resend-mail:proposal-deadline' . $approver_name->id, 2, function () use ($approver_name, $list_of_proposal) {
                    $approver_name->notify(new ProposalDeadlineNotification($list_of_proposal));
                }, 1);
            }
        }
    }
}
