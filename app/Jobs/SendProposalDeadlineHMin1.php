<?php

namespace App\Jobs;

use App\Events\ProposalDeadlineH1Event;
use App\Models\ProposalSubmission;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class SendProposalDeadlineHMin1 implements ShouldQueue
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
            $oneDayBefore = Carbon::parse($proposal->submission_response_deadline)
                ->setTimezone('Asia/Jakarta')
                ->subDay();

            if ($oneDayBefore->isToday()) {
                $proposalWithDeadline[] = $proposal;
            }
        }
        event(new ProposalDeadlineH1Event($proposalWithDeadline));
    }
}
