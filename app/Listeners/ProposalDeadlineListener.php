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
            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();

            $delaySeconds = 0;
            foreach ($approvers as $approver) {
                $approver->notify((new ProposalDeadlineNotification($list_of_proposal))->delay(now()->addSeconds($delaySeconds)));
                $delaySeconds += 1;
            }
        }
    }
}
