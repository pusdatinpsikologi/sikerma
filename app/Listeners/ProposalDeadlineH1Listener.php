<?php

namespace App\Listeners;

use App\Events\ProposalDeadlineH1Event;
use App\Models\User;
use App\Notifications\ProposalDeadlineH1Notification;
use Illuminate\Support\Facades\Log;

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
        $list_of_proposal = $event->proposal;
        $approver = $list_of_proposal[0]->approvals->whereIn('status', ['Menunggu Persetujuan', 'Revisi'])->last()->approver_email;
        $approver_name = User::where('email', $approver)->first();
        if ($approver_name) {
            $approver_name->notify(new ProposalDeadlineH1Notification($list_of_proposal));
        }
    }
}
