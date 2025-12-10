<?php

namespace App\Jobs;

use App\Events\ProposalDeadlineEvent;
use App\Models\ProposalSubmission;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendProposalDeadlineToday implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $all_proposal = ProposalSubmission::with('approvals')->get()->all();
        $proposalWithDeadline = [];

        foreach ($all_proposal as $proposal) {
            $deadline = Carbon::parse($proposal->submission_response_deadline)
                ->setTimezone('Asia/Jakarta');

            if ($deadline->isToday()) {
                $proposalWithDeadline[] = $proposal;
            }
        }
        event(new ProposalDeadlineEvent($proposalWithDeadline));
    }
}
