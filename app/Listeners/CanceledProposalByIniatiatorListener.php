<?php

namespace App\Listeners;

use App\Events\CanceledProposalByInitiatorEvent;
use App\Models\User;
use App\Notifications\CanceledProposalByInitiatorNotification;
use App\Notifications\CanceledProposalFromInitiatorNotification;
use App\Services\UtilService;

class CanceledProposalByIniatiatorListener
{
    /**
     * Create the event listener.
     */
    public function __construct(private UtilService $utilService)
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(CanceledProposalByInitiatorEvent $event): void
    {
        $proposal = $event->proposalSubmission;
        $initiator = $proposal->users()->where('email', $proposal->created_by)->first();
        $approvers = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get()->all();

        if ($initiator) {
            $initiator->notify(new CanceledProposalByInitiatorNotification($proposal));
        }

        $delaySeconds = 0;
        foreach ($approvers as $approver) {
            $approver->notify((new CanceledProposalFromInitiatorNotification($proposal, $this->utilService))->delay(now()->addSeconds($delaySeconds)));
            $delaySeconds += 1;
        }
    }
}
