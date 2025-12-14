<?php

namespace App\Jobs;

use App\Events\ProposalDeadlineEvent;
use App\Events\ProposalDeadlineH1Event;
use App\Models\ProposalSubmission;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class SendProposalDeadline implements ShouldQueue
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
        $today = Carbon::today('Asia/Jakarta');

        foreach ($all_proposal as $proposal) {
            $deadline = Carbon::parse($proposal->submission_response_deadline)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $proposalWithThreeDayBeforeDeadline[] = $proposal;
                    break;
                case 2:
                    $proposalWithTwoDayBeforeDeadline[] = $proposal;
                    break;
                case 1:
                    $proposalWithOneDayBeforeDeadline[] = $proposal;
                    break;
                case 0:
                    $proposalWithDeadlineToday[] = $proposal;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($proposalWithThreeDayBeforeDeadline)) {
            event(new ProposalDeadlineH1Event(
                $proposalWithThreeDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($proposalWithTwoDayBeforeDeadline)) {
            event(new ProposalDeadlineH1Event(
                $proposalWithTwoDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($proposalWithOneDayBeforeDeadline)) {
            event(new ProposalDeadlineH1Event(
                $proposalWithOneDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($proposalWithDeadlineToday)) {
            event(new ProposalDeadlineEvent($proposalWithDeadlineToday, $today->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
