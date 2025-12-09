<?php

namespace App\Listeners;

use App\Events\ProposalDeadlineH1Event;
use App\Models\User;
use App\Notifications\ProposalDeadlineH1Notification;

class ProposalDeadlineH1Listener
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
        $proposal = $event->proposal;
        $approver = $proposal->approvals->where('status', ['Menunggu Persetujuan', 'Revisi'])->last()->approver_email;
        $approver_name = User::where('email', $approver)->first();
        if ($approver_name) {
            $approver_name->notify(new ProposalDeadlineH1Notification($proposal));
        }
    }
}
