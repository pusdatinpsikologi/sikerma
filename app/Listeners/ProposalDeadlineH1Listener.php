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
        $list_of_proposal = $event->proposal;
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        $delaySeconds = 0;
        foreach ($approvers as $approver) {
            $approver->notify((new ProposalDeadlineH1Notification($list_of_proposal, $event->deadline))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 2;
        }
    }
}
