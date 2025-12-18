<?php

namespace App\Jobs;

use App\Events\CanceledProposalAutomaticallyEvent;
use App\Models\ProposalSubmission;
use App\Models\ProposalSubmissionApproval;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class CanceledProposalAutomatically implements ShouldQueue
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
        DB::transaction(function () {
            $today = Carbon::today('Asia/Jakarta');
            $outdatedProposal = ProposalSubmission::with(['approvals', 'users'])
                ->whereDate('submission_response_deadline', '<', $today)
                ->get()
                ->all();

            if (!empty($outdatedProposal)) {
                foreach ($outdatedProposal as $proposal) {
                    // create approval log
                    $approval = ProposalSubmissionApproval::create([
                        'approver_email' => 'venturralevel@gmail.com',
                        'status' => 'Dibatalkan',
                        'notes' => 'Pengajuan dibatalkan oleh otomatis oleh sistem',
                        'created_by' => 'System',
                    ]);
                    $approval->proposalSubmission()->associate($proposal->id);
                    $approval->save();

                    $proposal->update(['latest_status' => 'Dibatalkan', 'updated_by' => 'System']);
                    event(new CanceledProposalAutomaticallyEvent($proposal));
                    $proposal->delete();
                    Log::info('Proposal is canceled automatically');
                }
            }
        });
    }
}
