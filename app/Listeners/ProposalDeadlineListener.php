<?php

namespace App\Listeners;

use App\Events\ProposalDeadlineEvent;
use App\Models\User;
use App\Notifications\ProposalDeadlineNotification;

class ProposalDeadlineListener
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
                $approver_name->notify(new ProposalDeadlineNotification($list_of_proposal));
            }
        }
    }
}
