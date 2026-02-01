<?php

namespace App\Listeners;

use App\Events\ProposalDeadlineH1Event;
use App\Models\User;
use App\Notifications\ProposalDeadlineH1Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class ProposalDeadlineH1Listener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(ProposalDeadlineH1Event $event): void
    {
        $list_of_proposal = $event->proposal;
        $approver = $list_of_proposal[0]->approvals->whereIn('status', ['Menunggu Persetujuan', 'Revisi'])->last()->approver_email;
        $approver_name = User::where('email', $approver)->first();
        if ($approver_name) {
            RateLimiter::attempt('resend-mail:proposal-deadline-h1' . $approver_name->id, 2, function () use ($approver_name, $list_of_proposal, $event) {
                $approver_name->notify(new ProposalDeadlineH1Notification($list_of_proposal, $event->deadline));
            }, 1);
        }
    }
}
